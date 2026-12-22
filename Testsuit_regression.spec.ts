
import {test} from "@playwright/test";
import { General } from "../lib/General";

test.describe('Regression Test Suite', () => {

test('@regression_tc001 - login and logout', async ({page}) => {
    const obj = new General(page);
    
    await obj.openApplication();
    await obj.login();
    //await obj.logout();
})

test('@smoke_tc002 - login and logout', async ({page}) => {
    const obj = new General(page);
    await obj.openApplication();
    await obj.waitstmt();
    await obj.login();
    await obj.addNewEmployee();
    await obj.waitstmt();
    //await obj.logout();
   
});
//
});