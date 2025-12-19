import { UiModel } from '@durlabh/dframework-ui';

const Users = new UiModel({
    title: 'User',
    preferenceId: null,
    defaultSort: 'FirstName',
    relations: ["Site"], //child grid
    module: "Users",
    columns: [
        { field: 'UserId', width: 70 },
        { field: 'FirstName', label: 'First name', width: 130, type: 'string', max: 20 , required: true },
        { field: 'LastName', label: 'Last name', width: 130, type: 'string', max: 20 },
        { field: 'EmailId', label: 'Email', width: 200, type: 'email', required: true },
        { field: 'PasswordHash', label: 'Password', gridLabel: null, width: 150, type: 'password' },
        { field: 'ConfirmPassword', label: 'Confirm Password', gridLabel: null, width: 150, type: 'password', validate: 'compare:PasswordHash' },
        { field: 'PhoneNumber', label: 'Phone Number', width: 150, type: 'string', max: 10, required: true },
        { field: 'Address', label: 'Address', width: 100, type: 'string', multiline: true, variant: 'outlined' },
        { field: 'Age', label: 'Age', width: 100, type: 'number', readOnly: true },
        { field: 'DateOfBirth', label: 'Date of Birth', width: 150, type: 'date', required: true },
        { field: 'IsActive', label: 'Active', width: 80, type: 'boolean' },
        { field: 'CountryId', label: 'Country', width: 130, type: 'select', lookup: 'Countries' },
        { field: 'UserTools', label: 'Tools', type:'autocomplete', width: 130, lookup: 'Tools', gridLabel: null }
    ]
});
export default Users;