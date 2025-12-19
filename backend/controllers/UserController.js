import BusinessBase from "@durlabh/dframework/business/business-base";
import dayjs from "dayjs";

class UserController extends BusinessBase {
    tableName = 'Users';
    keyField = 'UserId';
    standardTable = true;
    module = 'Users';

    readOnlyColumns = [
        'ConfirmPassword'
    ]

    childTables = [
      { tableName: "Sites", foreignKey: "AssociatedUserId" },
    ];

    multiSelectColumns = {
        UserTools: {
            table: 'UserTools',
            column: 'ToolId'
        }
    };

    async beforeSave({ values}) {
        values.Age = dayjs().diff(dayjs(values.DateOfBirth), 'year');
    }
}

export default UserController;