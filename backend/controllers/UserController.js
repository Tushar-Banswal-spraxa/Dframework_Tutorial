import BusinessBase from "@durlabh/dframework/business/business-base";
import dayjs from "dayjs";

class UserController extends BusinessBase {
    tableName = 'Users';
    keyField = 'UserId';
    standardTable = true;

    async beforeSave({ values}) {
        delete values.ConfirmPassword;
        values.Age = dayjs().diff(dayjs(values.DateOfBirth), 'year');
    }
}

export default UserController;