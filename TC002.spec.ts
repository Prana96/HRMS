
import {test} from "@playwright/test";
import { General } from "../lib/General";


test('tc002 - login and logout', async ({page}) => {
    const obj = new General(page);
    await obj.openApplication();
    await obj.waitstmt();
    await obj.login();
    await obj.addNewEmployee();
    await obj.waitstmt();
    //await obj.logout();
   
});
