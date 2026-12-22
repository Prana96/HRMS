//To provide actual automation scripts 

import {test} from "@playwright/test";
import { General } from "../lib/General";

test('tc001 - login and logout', async ({page}) => {
    const obj = new General(page);
    
    await obj.openApplication();
    await obj.login();
    //await obj.logout();
    console.log("EXECUTION COMPLETED")
});
