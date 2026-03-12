import axios from "axios"

const api = axios.create({
  baseURL: "/api",
})

export const fetchEntries = async () => {
  const res = await api.get("/entries")
  return res.data
}

export const createEntry = async (data: any) => {
  const res = await api.post("/entries", data)
  return res.data
}

export const fetchProjects = async () => {
  const res = await api.get("/projects")
  return res.data
}

export const createProject = async (data: any) => {
  const res = await api.post("/projects", data)
  return res.data
}

export const fetchResources = async () => {
  const res = await api.get("/resources")
  return res.data
}

export const createResource = async (data: any) => {
  const res = await api.post("/resources", data)
  return res.data
}

export const fetchDashboard = async () => {
  const res = await api.get("/dashboard")
  return res.data
}
export const fetchEntry = async (id: string) => {
  const res = await api.get(`/entries/${id}`)
  return res.data
}

export const updateEntry = async (id: string, data: any) => {
  const res = await api.put(`/entries/${id}`, data)
  return res.data
}

export const deleteEntry = async (id: string) => {
  const res = await api.delete(`/entries/${id}`)
  return res.data
}