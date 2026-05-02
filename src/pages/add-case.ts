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

// 2. Logic: Form Submission[cite: 1, 2]
export async function handleCreate(event: Event) {
    event.preventDefault();
    clearErrors();

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    const payload = {
        title: formData.get('title'),
        description: formData.get('description') || null,
        status: 'DRAFT', // Default status for new cases
        dueDate: formData.get('dueDate')
    };

    try {
        await apiClient.post('/cases/add', payload); // Matches CaseController
        window.location.href = '/index.html'; 
    } catch (error) {
        const axiosError = error as AxiosError<{ fieldErrors?: Record<string, string> }>;
        
        if (axiosError.response?.data?.fieldErrors) {
            displayValidationErrors(axiosError.response.data.fieldErrors);
        } else {
            console.error("Operation failed", axiosError.message);
        }
    }
}

if (typeof window !== 'undefined' && !window.__vitest_browser__) {
    document.getElementById('add-case-form')?.addEventListener('submit', handleCreate);
}