public with sharing class CollectionDashboardController {

    public class DashboardData {
        @AuraEnabled public Integer assignedCases;
        @AuraEnabled public Decimal totalOverdueAmount;
        @AuraEnabled public Decimal todayTarget;
        @AuraEnabled public Decimal todayActualCollected;

        @AuraEnabled public Integer dpd1to30;
        @AuraEnabled public Integer dpd31to60;
        @AuraEnabled public Integer dpd61to90;
        @AuraEnabled public Integer dpd90Plus;

        @AuraEnabled public List<Collection_Case__c> caseList;
    }

    @AuraEnabled(cacheable=true)
    public static DashboardData getCollectionDashboardData() {
        DashboardData data = new DashboardData();

        Id currentUserId = UserInfo.getUserId();
        Date todayDate = Date.today();

        // 1) Assigned Collection Cases for current collector
        List<Collection_Case__c> cases = [
            SELECT Id,
                   Name,
                   Collector__c,
                   Collector__r.Name,
                   DPD__c,
                   Overdue_Amount__c,
                   Loan_Account__r.Name
            FROM Collection_Case__c
            WHERE Collector__c = :currentUserId
            ORDER BY DPD__c DESC
        ];

        data.caseList = cases;
        data.assignedCases = cases.size();

        Decimal overdueTotal = 0;
        Integer bucket1to30 = 0;
        Integer bucket31to60 = 0;
        Integer bucket61to90 = 0;
        Integer bucket90Plus = 0;

        for (Collection_Case__c cc : cases) {
            if (cc.Overdue_Amount__c != null) {
                overdueTotal += cc.Overdue_Amount__c;
            }

            if (cc.DPD__c != null) {
                Integer dpd = Integer.valueOf(cc.DPD__c);

                if (dpd >= 1 && dpd <= 30) {
                    bucket1to30++;
                } else if (dpd >= 31 && dpd <= 60) {
                    bucket31to60++;
                } else if (dpd >= 61 && dpd <= 90) {
                    bucket61to90++;
                } else if (dpd > 90) {
                    bucket90Plus++;
                }
            }
        }

        data.totalOverdueAmount = overdueTotal;
        data.dpd1to30 = bucket1to30;
        data.dpd31to60 = bucket31to60;
        data.dpd61to90 = bucket61to90;
        data.dpd90Plus = bucket90Plus;

        // 2) Today's target and actual from Collection_Target__c
        List<Collection_Target__c> targets = [
            SELECT Id,
                   Collector__c,
                   Target_Date__c,
                   Daily_Target_Amount__c,
                   Actual_Collected_Amount__c
            FROM Collection_Target__c
            WHERE Collector__c = :currentUserId
            AND Target_Date__c = :todayDate
        ];

        Decimal targetTotal = 0;
        Decimal actualTotal = 0;

        for (Collection_Target__c ct : targets) {
            if (ct.Daily_Target_Amount__c != null) {
                targetTotal += ct.Daily_Target_Amount__c;
            }
            if (ct.Actual_Collected_Amount__c != null) {
                actualTotal += ct.Actual_Collected_Amount__c;
            }
        }

        data.todayTarget = targetTotal;
        data.todayActualCollected = actualTotal;

        return data;
    }
}