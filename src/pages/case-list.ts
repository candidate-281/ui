import apiClient from '../api/client';
import { type CaseDTO } from '../types/case';

export function generateRowHTML(c: CaseDTO): HTMLTableRowElement {
    const tr = document.createElement('tr');
    tr.className = "border-b hover:bg-gray-50 transition";
    
    // Use textContent for all user-supplied data to prevent XSS
    tr.innerHTML = `
        <td class="px-6 py-4 font-medium text-blue-600"></td>
        <td class="px-6 py-4"></td>
        <td class="px-6 py-4"><span class="status-badge px-2 py-1 rounded text-xs font-bold bg-gray-100 text-gray-800"></span></td>
        <td class="px-6 py-4 text-gray-600"></td>
        <td class="px-6 py-4 flex gap-4">
            <a class="edit-link text-blue-600 hover:underline">Edit</a>
            <button class="delete-trigger text-red-600 hover:underline">Delete</button>
        </td>
    `;

    const cells = tr.querySelectorAll('td');
    cells[0].textContent = c.caseNumber; 
    cells[1].textContent = c.title;      
    tr.querySelector('.status-badge')!.textContent = c.status;
    cells[3].textContent = new Date(c.dueDate).toLocaleDateString();
    
    const editLink = tr.querySelector('.edit-link') as HTMLAnchorElement;
    editLink.href = `/update-case.html?id=${encodeURIComponent(c.id)}`; // Prevent URL injection

    const deleteBtn = tr.querySelector('.delete-trigger') as HTMLButtonElement;
    deleteBtn.dataset.id = c.id;
    deleteBtn.dataset.number = c.caseNumber;

    return tr;
}

export function renderTable(cases: CaseDTO[]) {
    const tableBody = document.getElementById('case-table-body');
    if (!tableBody) return;

    tableBody.innerHTML = ''; // Clear existing
    if (cases.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" class="p-4 text-center">No cases found.</td></tr>';
        return;
    }

    cases.forEach(c => tableBody.appendChild(generateRowHTML(c)));
    setupDeleteListeners();
}

export async function fetchAndLoadCases() {
    const statusFilter = document.getElementById('status-filter') as HTMLSelectElement;
    const selectedStatus = statusFilter?.value;

    try {
        const response = await apiClient.get('/cases', {
            params: { status: selectedStatus || undefined } // Matches Java @RequestParam
        });
        renderTable(response.data.content);
    } catch (err) {
        console.error("Fetch failed", err);
    }
}

function setupDeleteListeners() {
    document.querySelectorAll('.delete-trigger').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const target = e.target as HTMLElement;
            const id = target.getAttribute('data-id');
            const num = target.getAttribute('data-number');
            openDeleteModal(id, num);
        });
    });
}

function openDeleteModal(id: string | null, num: string | null) {
    const modal = document.getElementById('delete-modal');
    const span = document.getElementById('modal-case-number');
    if (modal && span && id) {
        span.textContent = num;
        modal.classList.remove('hidden');
        // Store ID on confirm button for later
        document.getElementById('confirm-delete')?.setAttribute('data-target-id', id);
    }
}

if (typeof window !== 'undefined' && !window.__vitest_browser__) {
    document.getElementById('status-filter')?.addEventListener('change', fetchAndLoadCases);
    document.getElementById('refresh-btn')?.addEventListener('click', fetchAndLoadCases);
    fetchAndLoadCases();
}