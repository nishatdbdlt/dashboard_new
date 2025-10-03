/** @odoo-module **/

import { Component, onWillStart, useState } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { useService } from "@web/core/utils/hooks";

export class BdDashboard extends Component {
    setup() {
        this.rpc = useService("rpc");
        this.state = useState({ data: [] });

        onWillStart(async () => {
            await this.loadDashboardData();
        });
    }

    async loadDashboardData() {
        try {
            // Example static data for now
            const data = [
                { name: "Revenue", values: [1200, 5000, 300], isHeader: false },
                { name: "Expenses", values: [-300, -1200, -100], isHeader: false },
                { name: "Profit", values: [900, 3800, 200], isHeader: true },
            ];
            this.state.data = data;
            this.renderTable();
        } catch (e) {
            console.error("Error loading dashboard:", e);
        }
    }

    formatCurrency(value) {
        if (value == null || value === '') return '—';
        const isNegative = value < 0;
        const abs = Math.abs(value);
        let formatted;
        if (abs >= 1_000_000) formatted = '$' + (abs / 1_000_000).toFixed(2) + 'M';
        else if (abs >= 1_000) formatted = '$' + (abs / 1_000).toFixed(1) + 'K';
        else formatted = '$' + abs;
        return isNegative ? '-' + formatted : formatted;
    }

    getCellClass(value) {
        if (value == null || value === '') return '';
        if (value < 0) return 'negative';
        if (value === 0) return 'zero';
        return 'positive';
    }

    renderTable() {
        const tbody = document.getElementById('tableBody');
        if (!tbody) return;
        tbody.innerHTML = '';
        this.state.data.forEach(row => {
            const tr = document.createElement('tr');
            if (row.isHeader) tr.classList.add('row-header');

            const nameTd = document.createElement('td');
            nameTd.textContent = row.name;
            tr.appendChild(nameTd);

            row.values.forEach(v => {
                const td = document.createElement('td');
                td.textContent = this.formatCurrency(v);
                td.className = this.getCellClass(v);
                tr.appendChild(td);
            });

            tbody.appendChild(tr);
        });

        this.attachButtonListeners();
    }

    attachButtonListeners() {
        document.querySelector('.btn-refresh')?.addEventListener('click', () => this.loadDashboardData());
        document.querySelector('.btn-export')?.addEventListener('click', () => this.exportCSV());
        document.querySelector('.btn-print')?.addEventListener('click', () => window.print());
    }

    exportCSV() {
        const table = document.getElementById('reportTable');
        const rows = table.querySelectorAll('tr');
        const csv = Array.from(rows).map(r => Array.from(r.cells).map(c => c.textContent).join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'dashboard.csv';
        a.click();
        URL.revokeObjectURL(url);
    }
}

BdDashboard.template = "bd_dashboard.Dashboard";
registry.category("actions").add("bd_dashboard", BdDashboard);
