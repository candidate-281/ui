import { describe, it, expect, beforeEach } from 'vitest';
import { displayValidationErrors } from '../src/pages/update-case';

describe('Basic Validation Tests', () => {
    beforeEach(() => {
        document.body.innerHTML = `
            <div id="error-title" class="hidden"></div>
            <div id="error-dueDate" class="hidden"></div>
        `;
    });

    it('should show error message and remove hidden class', () => {
        const mockErrors = { title: 'Title is required' };
        
        displayValidationErrors(mockErrors);
        
        const errorDiv = document.getElementById('error-title');
        expect(errorDiv?.textContent).toBe('Title is required');
        expect(errorDiv?.classList.contains('hidden')).toBe(false);
    });
});