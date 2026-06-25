import { LightningElement, wire } from 'lwc';
import getCollectionDashboardData from '@salesforce/apex/CollectionDashboardController.getCollectionDashboardData';

export default class CollectionDashboard extends LightningElement {
    dashboardData;
    error;

    @wire(getCollectionDashboardData)
    wiredDashboard({ data, error }) {
        if (data) {
            this.dashboardData = data;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.dashboardData = undefined;
            console.error('Error loading collection dashboard:', error);
        }
    }

    get hasData() {
        return this.dashboardData != null;
    }

    get caseList() {
        return this.dashboardData?.caseList || [];
    }
}