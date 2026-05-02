import apiClient from '../api/client';
import { AxiosError } from 'axios';

export function clearErrors() {
    document.querySelectorAll('[id^="error-"]').forEach(el => {
        el.classList.add('hidden');
        el.textContent = '';
    });
}

export function displayValidationErrors(fieldErrors: Record<string, string>) {
    Object.entries(fieldErrors).forEach(([field, message]) => {
        const errorDiv = document.getElementById(`error-${field}`);
        if (errorDiv) {
            errorDiv.textContent = message;
            errorDiv.classList.remove('hidden');
        }
    });
}

export async function handleUpdate(event: Event) {
    event.preventDefault();
    clearErrors();

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);
    const caseId = new URLSearchParams(window.location.search).get('id');

    const payload = {
        title: formData.get('title'),
        description: formData.get('description') || null,
        status: formData.get('status'),
        dueDate: formData.get('dueDate')
    };

    try {
        await apiClient.put(`/cases/update/${caseId}`, payload);
        window.location.href = '/index.html'; 
    } catch (error) {
        // Line 39 fix: Specify AxiosError instead of any[cite: 6]
        const axiosError = error as AxiosError<{ fieldErrors?: Record<string, string> }>;
        if (axiosError.response?.data?.fieldErrors) {
            displayValidationErrors(axiosError.response.data.fieldErrors);
        }
    }
}

if (typeof window !== 'undefined' && !window.__vitest_browser__) {
    document.getElementById('update-case-form')?.addEventListener('submit', handleUpdate);
}