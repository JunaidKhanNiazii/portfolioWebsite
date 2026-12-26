import { useState, useEffect, useCallback } from 'react'
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc, writeBatch } from 'firebase/firestore'
import { signOut } from 'firebase/auth'
import { db, auth } from '../firebase'
import { sortProjects } from '../projectUtils'

export default function useAdminData() {
  const [projects, setProjects] = useState([])
  const [contacts, setContacts] = useState([])
  const [certs,    setCerts]    = useState([])
  const [toast, setToast]       = useState(null)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  const fetchProjects = useCallback(async () => {
    const snap = await getDocs(collection(db, 'projects'))
    setProjects(sortProjects(snap.docs.map(d => ({ id: d.id, ...d.data() }))))
  }, [])

  const fetchContacts = useCallback(async () => {
    const snap = await getDocs(collection(db, 'contacts'))
    setContacts(
      snap.docs
        .map(d => ({ id: d.id, ...d.data() }))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    )
  }, [])

  const fetchCerts = useCallback(async () => {
    const snap = await getDocs(collection(db, 'certifications'))
    setCerts(
      snap.docs
        .map(d => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
    )
  }, [])

  useEffect(() => { fetchProjects(); fetchContacts(); fetchCerts() }, [fetchProjects, fetchContacts, fetchCerts])

  // ── Projects CRUD ──
  // Saves the sequence 1, 2, 3… for the given ids, plus the edited or new project, in one write.
  const commitProjects = async (ids, changedId, payload, isNew) => {
    const batch = writeBatch(db)
    ids.forEach((id, i) => {
      const ref   = doc(db, 'projects', id)
      const order = i + 1
      if (id === changedId) {
        if (isNew) batch.set(ref, { ...payload, order })
        else batch.update(ref, { ...payload, order })
      } else if (projects.find(p => p.id === id)?.order !== order) {
        batch.update(ref, { order })
      }
    })
    await batch.commit()
  }

  const saveProject = async (form, editId) => {
    const payload = {
      title:               form.title,
      category:            form.category,
      description:         form.description,
      detailedDescription: form.detailedDescription || '',
      githubLink:          form.githubLink,
      websiteLink:         form.websiteLink,
      imageUrl:            form.imageUrl,
      images:              form.images,
      tags:                form.tags.split(',').map(s => s.trim()).filter(Boolean),
      features:            form.features.split('\n').map(s => s.trim()).filter(Boolean),
      updatedAt:           new Date().toISOString(),
    }
    // Put the project at the chosen position; the others move to make room.
    const id  = editId || doc(collection(db, 'projects')).id
    const ids = projects.map(p => p.id).filter(pid => pid !== editId)
    ids.splice(Math.max(0, (Number(form.order) || ids.length + 1) - 1), 0, id)
    if (!editId) payload.createdAt = payload.updatedAt

    try {
      await commitProjects(ids, id, payload, !editId)
    } catch (err) {
      console.error(err)
      showToast('Project was not saved. Please try again.', 'error')
      return false
    }
    showToast(editId ? 'Project updated!' : 'Project added!')
    await fetchProjects()
    return true
  }

  const moveProject = async (id, step) => {
    const ids  = projects.map(p => p.id)
    const from = ids.indexOf(id)
    const to   = from + step
    if (from < 0 || to < 0 || to >= ids.length) return
    ids.splice(to, 0, ids.splice(from, 1)[0])
    try {
      await commitProjects(ids)
      await fetchProjects()
    } catch (err) {
      console.error(err)
      showToast('Sequence was not saved. Please try again.', 'error')
    }
  }

  const deleteProject = async (id) => {
    if (!window.confirm('Delete this project?')) return false
    await deleteDoc(doc(db, 'projects', id))
    fetchProjects()
    showToast('Project deleted.', 'info')
    return true
  }

  // ── Certifications CRUD ──
  const saveCert = async (form, editId) => {
    const payload = {
      title:         form.title,
      issuer:        form.issuer,
      date:          form.date,
      type:          form.type,
      description:   form.description,
      credentialUrl: form.credentialUrl,
      imageUrl:      form.imageUrl,
      order:         Number(form.order) || 0,
      updatedAt:     new Date().toISOString(),
    }
    if (editId) {
      await updateDoc(doc(db, 'certifications', editId), payload)
      showToast('Certification updated!')
    } else {
      await addDoc(collection(db, 'certifications'), { ...payload, createdAt: new Date().toISOString() })
      showToast('Certification added!')
    }
    fetchCerts()
  }

  const deleteCert = async (id) => {
    if (!window.confirm('Delete this certification?')) return
    await deleteDoc(doc(db, 'certifications', id))
    fetchCerts()
    showToast('Deleted.', 'info')
  }

  // ── Contacts CRUD ──
  const markRead = async (id) => {
    await updateDoc(doc(db, 'contacts', id), { status: 'read' })
    fetchContacts()
  }

  const deleteContact = async (id) => {
    if (!window.confirm('Delete this message?')) return
    await deleteDoc(doc(db, 'contacts', id))
    fetchContacts()
    showToast('Message deleted.', 'info')
  }

  // ── Auth ──
  const logout = async () => { await signOut(auth); window.location.hash = '' }

  const unreadCount = contacts.filter(c => c.status === 'unread').length

  return {
    projects, contacts, certs, unreadCount, toast,
    saveProject, moveProject, deleteProject,
    saveCert, deleteCert,
    markRead, deleteContact,
    logout, showToast,
  }
}
