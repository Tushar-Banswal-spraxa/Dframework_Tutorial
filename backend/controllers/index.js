import UserController from "./UserController.js";
import EmployeeController from "./EmployeeController.js";

export default {
    User: UserController,
    Employee: EmployeeController,
    LookupType: { user: {} },
    Lookup: { user: {} }
}