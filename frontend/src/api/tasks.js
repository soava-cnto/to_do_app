import axios from "axios";
import { auth } from "../auth/FirebaseConfig";

const API_URL = "http://localhost:8000";

async function getAuthHeaders() {
    const token = await auth.currentUser.getIdToken();
    return {
        Authorization: `Bearer ${token}`,
    };
}

export async function getTasks() {
    const headers = await getAuthHeaders();
    const res = await axios.get(`${API_URL}/tasks/`, { headers });
    return res.data;
}

export async function createTask(task) {
    const headers = await getAuthHeaders();
    const res = await axios.post(`${API_URL}/tasks/`, task, { headers });
    return res.data;
}
