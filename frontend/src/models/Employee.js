import { UiModel } from "@durlabh/dframework-ui";

const Employees = new UiModel({
    title: 'Employee',
    preferenceId: null,
    defaultSort: 'FirstName',
    showHistory: false,
    columns: [
        { field: 'EmployeeId', width: 70 },
        { field: 'FirstName', label: 'First name', width: 130, type: 'string' },
        { field: 'LastName', label: 'Last name', width: 130, type: 'string' },
    ]
});

export default Employees;