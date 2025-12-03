import { UiModel } from '@durlabh/dframework-ui';

const Users = new UiModel({
    title: 'User',
    preferenceId: null,
    defaultSort: 'FirstName',
    showHistory: false,
    columns: [
        { field: 'UserId', width: 70 },
        { field: 'FirstName', label: 'First name', width: 130, type: 'string' },
        { field: 'LastName', label: 'Last name', width: 130, type: 'string' },
        { field: 'EmailId', label: 'Email', width: 200, type: 'string' },
        { field: 'PhoneNumber', label: 'Phone Number', width: 150, type: 'string' },
        { field: 'Address', label: 'Address', width: 100, type: 'string' },
    ]
});

export default Users;