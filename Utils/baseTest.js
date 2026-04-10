import {test as base, expect} from "@playwright/test"
import { createLog } from "./Logger"
import {ENV,envConfig} from "../config/env"
import path from "path"

export const test=base.extend
({
    logger: async({page},use,testInfo)=>{
        const {logger,filePath}=createLog(testInfo.title)
        logger.info(`ENV: ${ENV}`)
        logger.info(`BaseURL: ${envConfig.baseURL}`)
        logger.info("Test Started")
        try{
            await use(logger)
            if (testInfo.status==="passed")
            {logger.info(`Test Passed: ${testInfo.title}`)
            }
          }
          catch(error)
          {logger.error(error)
            throw error
          }
         finally 
         {
         if (testInfo.status === "failed" && testInfo.error) {
         logger.error(`Test Failed: ${testInfo.title}`);
         logger.error(testInfo.error);
         }
        logger.info(`Test Finished: ${testInfo.title} | Status: ${testInfo.status}`)
        
        await new Promise(resolve => setTimeout(resolve, 200));
        await testInfo.attach("Execution Log", {
        path: filePath,
        contentType: "text/plain",
        });
          if (testInfo.status === "failed") {
        const safeName = testInfo.title.replace(/[^a-zA-Z0-9-_]/g, "_");
        const screenshotPath = path.join(process.cwd(), "Logs", `${safeName}.png`)
        await page.screenshot({ path: screenshotPath })
        await testInfo.attach("Failed Screenshot", {
        path: screenshotPath,
        contentType: "image/png",
            })
        logger.info(`Screenshot saved: ${screenshotPath}`);
        }
    }}
})



