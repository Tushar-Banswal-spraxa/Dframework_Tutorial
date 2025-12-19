import BusinessBase from "@durlabh/dframework/business/business-base";

class SiteController extends BusinessBase {
    tableName = 'Sites';
    keyField = 'SiteId';
    standardTable = true;
    module = 'Users';
}

export default SiteController;