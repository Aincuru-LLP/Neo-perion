import React, { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { format } from 'date-fns';
import { Edit2, ExternalLink, Mail, Paperclip, Phone, Plus, Trash2 } from 'lucide-react';
import { Helmet } from "react-helmet-async";
import { toast } from 'sonner';

import { ApplicationEditor } from '@/components/admin/ApplicationEditor';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';
import {
  deleteApplication,
  getSafeUrl,
  listApplications,
  listJobOptions,
  openResume,
  updateApplicationStatus,
} from '@/services/applicationService';
import { APPLICATION_STATUSES, type ApplicationStatus, type JobApplication } from '@/types/application';

const APPLICATIONS_KEY = ['admin', 'job-applications'];

export default function ApplicationsAdmin() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState<JobApplication | 'new' | null>(null);
  const [deleting, setDeleting] = useState<JobApplication | null>(null);

  const { data: applications = [], isLoading, isError } = useQuery({
    queryKey: APPLICATIONS_KEY,
    queryFn: listApplications,
  });
  const { data: jobs = [] } = useQuery({ queryKey: ['admin', 'job-options'], queryFn: listJobOptions });

  const refresh = () => queryClient.invalidateQueries({ queryKey: APPLICATIONS_KEY });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: ApplicationStatus }) => updateApplicationStatus(id, status),
    onSuccess: refresh,
    onError: (err) => {
      console.error('Error updating status:', err);
      toast.error('Could not update the status. Please try again.');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteApplication,
    onSuccess: (resumeRemoved) => {
      if (resumeRemoved) toast.success('Application deleted');
      else toast.warning('Application deleted, but its resume file could not be removed from storage.');
      refresh();
    },
    onError: (err) => {
      console.error('Error deleting application:', err);
      toast.error('Could not delete the application. Please try again.');
    },
  });

  const confirmDelete = () => {
    if (deleting) deleteMutation.mutate(deleting);
    setDeleting(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'reviewed': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'interview': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'accepted': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'rejected': return 'bg-red-500/10 text-red-400 border-red-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  if (editing) {
    return (
      <ApplicationEditor
        application={editing === 'new' ? undefined : editing}
        jobs={jobs}
        onCancel={() => setEditing(null)}
        onSaved={() => { setEditing(null); refresh(); }}
      />
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <Helmet>
        <title>Job Applications | Admin | AINCURU</title>
      </Helmet>

      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Applications</h1>
          <p className="text-slate-400">Review and manage job applicants.</p>
        </div>
        <button
          type="button"
          onClick={() => setEditing('new')}
          className="flex items-center gap-2 bg-neo-blue text-slate-900 px-4 py-2 rounded-lg font-bold hover:bg-neo-blue/90 transition-colors"
        >
          <Plus size={18} /> New Application
        </button>
      </div>

      <div className="bg-slate-900 border border-white/10 rounded-2xl overflow-x-auto">
        <table className="w-full min-w-[800px] text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 bg-slate-800/50">
              <th className="p-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Candidate</th>
              <th className="p-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Position</th>
              <th className="p-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Links</th>
              <th className="p-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
              <th className="p-4 text-xs font-semibold text-slate-400 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {isLoading ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-slate-400">Loading applications...</td>
              </tr>
            ) : isError ? (
              <tr>
                <td colSpan={5} className="p-12 text-center text-red-400">Could not load applications. Please refresh the page.</td>
              </tr>
            ) : applications.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-12 text-center text-slate-400">No applications received yet.</td>
              </tr>
            ) : (
              applications.map((app) => (
                <tr key={app.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="p-4 align-top">
                    <div className="font-bold text-white mb-1">{app.full_name}</div>
                    <div className="flex items-center gap-1.5 text-slate-400 text-sm mb-1">
                      <Mail size={14} /> {app.email}
                    </div>
                    {app.phone && (
                      <div className="flex items-center gap-1.5 text-slate-400 text-sm">
                        <Phone size={14} /> {app.phone}
                      </div>
                    )}
                  </td>
                  <td className="p-4 align-top">
                    <div className="text-white font-medium mb-1">
                      {app.careers?.title || 'Position removed'}
                    </div>
                    <div className="text-sm text-slate-500">
                      Applied {format(new Date(app.created_at), 'MMM dd, yyyy')}
                    </div>
                  </td>
                  <td className="p-4 align-top">
                    <div className="flex flex-col gap-2">
                      {app.resume_url && (
                        <button type="button" onClick={() => openResume(app.resume_url)} className="inline-flex items-center gap-1.5 text-sm text-neo-blue hover:underline w-fit">
                          <Paperclip size={14} /> View Resume
                        </button>
                      )}
                      {getSafeUrl(app.linkedin) && (
                        <a href={app.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-white transition-colors w-fit">
                          <ExternalLink size={14} /> LinkedIn Profile
                        </a>
                      )}
                      {getSafeUrl(app.portfolio) && (
                        <a href={app.portfolio} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-white transition-colors w-fit">
                          <ExternalLink size={14} /> Portfolio
                        </a>
                      )}
                      {app.cover_letter && (
                        <div className="mt-2 max-w-md whitespace-pre-wrap break-words text-sm text-slate-300">
                          <strong>Cover letter:</strong> {app.cover_letter}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="p-4 align-top">
                    <select
                      aria-label={`Status for ${app.full_name}`}
                      value={app.status || 'new'}
                      onChange={(e) => statusMutation.mutate({ id: app.id, status: e.target.value as ApplicationStatus })}
                      className={`text-xs font-medium px-2.5 py-1.5 rounded-md border focus:outline-none appearance-none cursor-pointer capitalize ${getStatusColor(app.status)}`}
                    >
                      {APPLICATION_STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
                    </select>
                  </td>
                  <td className="p-4 align-top">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        aria-label={`Edit application from ${app.full_name}`}
                        onClick={() => setEditing(app)}
                        className="p-2 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete application from ${app.full_name}`}
                        disabled={deleteMutation.isPending}
                        onClick={() => setDeleting(app)}
                        className="p-2 text-red-400 hover:text-white bg-red-500/10 hover:bg-red-500 rounded-lg transition-colors disabled:opacity-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        open={!!deleting}
        title="Delete application?"
        message={`This permanently deletes the application from ${deleting?.full_name} and their resume.`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleting(null)}
      />
    </div>
  );
}
