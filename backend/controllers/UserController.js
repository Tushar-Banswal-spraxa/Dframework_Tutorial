import BusinessBase from "@durlabh/dframework/business/business-base";
import dayjs from "dayjs";

class UserController extends BusinessBase {
    tableName = 'Users';
    keyField = 'UserId';
    standardTable = true;

    readOnlyColumns = [
        'ConfirmPassword'
    ]

    async beforeSave({ values}) {
        values.Age = dayjs().diff(dayjs(values.DateOfBirth), 'year');
    }
}

export default UserController;