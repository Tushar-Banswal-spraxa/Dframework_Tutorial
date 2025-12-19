import UserController from "./UserController.js";
import EmployeeController from "./EmployeeController.js";
import SiteController from "./SiteController.js";

export default {
    User: UserController,
    Employee: EmployeeController,
    LookupType: { user: {} },
    Lookup: { user: {} },
    Site: SiteController
}