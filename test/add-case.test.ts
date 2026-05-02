import { describe, it, expect, beforeEach } from 'vitest';
import { displayValidationErrors, clearErrors } from '../src/pages/add-case';

describe('Basic Add Case Tests', () => {
    beforeEach(() => {

        document.body.innerHTML = `
            <div id="error-title" class="hidden"></div>
            <div id="error-dueDate" class="hidden"></div>
        `;
    });

    it('should show validation errors when data is invalid', () => {
        const mockErrors = { title: 'Title is required', dueDate: 'Invalid date' };
        
        displayValidationErrors(mockErrors);
        
        const titleError = document.getElementById('error-title');
        const dateError = document.getElementById('error-dueDate');

        expect(titleError?.textContent).toBe('Title is required');
        expect(titleError?.classList.contains('hidden')).toBe(false);
        expect(dateError?.classList.contains('hidden')).toBe(false);
    });

    it('should hide errors when clearErrors is called', () => {
        const titleError = document.getElementById('error-title')!;
        titleError.classList.remove('hidden');
        
        clearErrors();
        
        expect(titleError.classList.contains('hidden')).toBe(true);
    });
});