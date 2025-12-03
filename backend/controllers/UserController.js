import BusinessBase from "@durlabh/dframework/business/business-base";

class UserController extends BusinessBase {
    tableName = 'Users';
    keyField = 'UserId';
    standardTable = true;
}

export default UserController;