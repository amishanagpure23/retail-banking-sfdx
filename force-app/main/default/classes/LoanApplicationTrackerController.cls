public with sharing class LoanApplicationTrackerController {

    @AuraEnabled(cacheable=true)
    public static Loan_Application__c getLoanApplication(Id recordId) {

        return [
            SELECT Id,
                   Name,
                   Status__c,
                   Amount__c,
                   Type__c
            FROM Loan_Application__c
            WHERE Id = :recordId
            LIMIT 1
        ];
    }
}