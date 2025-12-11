import BusinessBase from "@durlabh/dframework/business/business-base";

class EmployeeController extends BusinessBase {
    tableName = 'Employees';
    keyField = 'EmployeeId';
    standardTable = true;
}

export default EmployeeController;