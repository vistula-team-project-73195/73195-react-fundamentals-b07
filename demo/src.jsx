import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter, Link, Navigate, Route, Routes, useParams} from 'react-router';
import './style.css';

async function request(path, options) {
  const response = await fetch(path, options);
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || 'The task service could not complete this request.');
  }
  return response.json();
}

function useTaskData(path) {
  const [attempt, setAttempt] = useState(0);
  const [view, setView] = useState({status: 'loading'});
  useEffect(() => {
    const controller = new AbortController();
    setView({status: 'loading'});
    request(path, {signal: controller.signal}).then(data => {
      if (!controller.signal.aborted) setView({status: 'ready', data});
    }).catch(error => {
      if (!controller.signal.aborted) setView({status: 'error', message: error.message});
    });
    return () => controller.abort();
  }, [path, attempt]);
  function update(transform) {
    setView(old => old.status === 'ready' ? {...old, data: transform(old.data)} : old);
  }
  return {view, update, retry: () => setAttempt(n => n + 1)};
}

function Feedback({view, retry}) {
  if (view.status === 'loading') return <p role="status">Loading tasks…</p>;
  return <p role="alert">{view.message} <button onClick={retry}>Retry</button></p>;
}

function TaskForm({onCreate}) {
  const [title, setTitle] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  async function submit(event) {
    event.preventDefault();
    if (saving) return;
    if (!title.trim()) { setError('Enter a task title.'); return; }
    setSaving(true); setError('');
    try {
      const task = await request('/api/tasks', {method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({title: title.trim()})});
      onCreate(task); setTitle('');
    } catch (problem) { setError(problem.message); }
    finally { setSaving(false); }
  }
  return <form onSubmit={submit}><label htmlFor="title">New task</label>
    <div><input id="title" value={title} disabled={saving} maxLength={200} onChange={e => setTitle(e.target.value)}/>
    <button disabled={saving}>{saving ? 'Saving…' : 'Add task'}</button></div>
    {error && <p role="alert">{error}</p>}</form>;
}

function TaskItem({task, onUpdate}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function toggle() {
    setBusy(true); setError('');
    try {
      const saved = await request('/api/tasks/' + task.id, {method: 'PATCH', headers: {'Content-Type':'application/json'}, body: JSON.stringify({done: !task.done})});
      onUpdate(saved);
    } catch (problem) { setError(problem.message); }
    finally { setBusy(false); }
  }
  return <li><Link to={'/tasks/' + task.id}>{task.title}</Link> · {task.done ? 'Complete' : 'Open'}
    <button disabled={busy} onClick={toggle}>{busy ? 'Saving…' : task.done ? 'Reopen' : 'Complete'}</button>
    {error && <p role="alert">{error}</p>}</li>;
}

function TaskList({tasks, onUpdate}) {
  return <ul>{tasks.map(task => <TaskItem key={task.id} task={task} onUpdate={onUpdate}/>)}</ul>;
}

function TaskPage() {
  const {view, update, retry} = useTaskData('/api/tasks');
  const [filter, setFilter] = useState('All');
  if (view.status !== 'ready') return <Feedback view={view} retry={retry}/>;
  const tasks = view.data;
  const visible = tasks.filter(task => filter === 'All' || (filter === 'Complete') === task.done);
  return <><h1>Task board</h1><p>{tasks.filter(t => !t.done).length} open</p>
    <TaskForm onCreate={task => update(old => [...old, task])}/>
    <label>Show <select value={filter} onChange={e => setFilter(e.target.value)}>
      {['All','Open','Complete'].map(value => <option key={value}>{value}</option>)}</select></label>
    {visible.length ? <TaskList tasks={visible} onUpdate={saved => update(old => old.map(t => t.id === saved.id ? saved : t))}/>
      : <p>{tasks.length ? 'No matching tasks.' : 'No tasks yet.'}</p>}</>;
}

function Detail({id}) {
  const {view, retry} = useTaskData('/api/tasks/' + encodeURIComponent(id));
  return <><Link to="/tasks">← All tasks</Link>{view.status === 'ready'
    ? <><h1>{view.data.title}</h1><p>Task #{view.data.id} · {view.data.done ? 'Complete' : 'Open'}</p></>
    : <Feedback view={view} retry={retry}/>}</>;
}
function DetailRoute() {
  const {id} = useParams();
  return <Detail key={id} id={id}/>;
}
createRoot(document.getElementById('root')).render(<BrowserRouter><Routes>
  <Route path="/" element={<Navigate to="/tasks" replace/>}/>
  <Route path="/tasks" element={<TaskPage/>}/>
  <Route path="/tasks/:id" element={<DetailRoute/>}/>
  <Route path="*" element={<p>Page not found. <Link to="/tasks">Open task board</Link></p>}/>
</Routes></BrowserRouter>);
