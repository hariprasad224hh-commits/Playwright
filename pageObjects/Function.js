// utils/Function.js
const { expect } = require('@playwright/test');

class Functions {
  constructor(page) {
    this.page = page;
  }


  //   async dropDown(page) {
  //   try {
  //     const dropdown = page.locator('(//label[contains(text(),"Past Duration")]/following-sibling::div//div)[1]');
  //     await dropdown.waitFor({ state: 'visible', timeout: 10000 });
  //     await dropdown.click();

  //     const options = page.locator('//ul[@role="listbox"]/li');
  //     await options.nth(1).waitFor({ state: 'visible', timeout: 10000 });
  //     await options.nth(1).click();
  //   } catch (error) {
  //     throw new Error(`❌ dropDown interaction failed: ${error.message}`);
  //   }
  // }

  async dropDown(page, desiredText) {
    try {
      const dropdown = page.locator('(//label[contains(text(),"Past Duration")]/following-sibling::div//div)[1]');
      await dropdown.waitFor({ state: 'visible', timeout: 20000 });
      await dropdown.click();

      const option = page.locator('//ul[@role="listbox"]/li', { hasText: desiredText });
      await option.waitFor({ state: 'visible', timeout: 10000 });
      await option.click();
    } catch (error) {
      throw new Error(`❌ dropDown interaction failed: ${error.message}`);
    }
  }

  async selectDropDownDate(page, date) {
    try {
      await page.waitForTimeout(2000);
      
      const dropdown = page.locator('(//div[contains(@class,"MuiSelect-root")]/div)[1]');
      await dropdown.waitFor({ state: 'visible', timeout: 10000 });
      await dropdown.click();

      await page.waitForTimeout(2000);

      const option = page.locator('//span[contains(@class,"MuiTypography-root")]', { hasText: date });
      await option.waitFor({ state: 'visible', timeout: 10000 });
      await option.click();


    } catch (error) {
      throw new Error(`❌ dropDown interaction failed: ${error.message}`);
    }
  }

  // async selectItemFromDropDown(page, item, itemValue) {
  //   try {
  //     const dropdown = page.locator('//div[text()="'+item+'"]/following-sibling::div//input');
  //     await dropdown.waitFor({ state: 'visible', timeout: 10000 });
  //     await dropdown.click();

  //   const selectedValue = await page.locator('//li[normalize-space(text())="'+itemValue+'"]').inputValue();
  //   console.log("item Value is : " + selectedValue)
  //  if (selectedValue.includes(itemValue)) {
  //   await page.locator('//li[normalize-space(text())="'+itemValue+'"]').click();
  //       console.log(`✅ '${itemValue}' successfully selected from '${item}' dropdown.`);
  //     } else {
  //       throw new Error(`❌ Expected value '${itemValue}' not found in '${item}' dropdown. Got '${selectedValue}'`);
  //     }
  //   } catch (error) {
  //     throw new Error(`❌ dropDown interaction failed: ${error.message}`);
  //   }
  // }

  async selectItemFromDropDown(page, item, itemValues) {
    try {
      // Open dropdown by clicking the corresponding input
      const dropdown = page.locator(`//div[text()="${item}"]/following-sibling::div//input`);
      await dropdown.waitFor({ state: 'visible', timeout: 20000 });
      await dropdown.scrollIntoViewIfNeeded();
      await dropdown.click();

      await page.waitForTimeout(2000);
      // Iterate over each value and select it
      for (const value of itemValues) {
        const option = page.getByText(value, { exact: true });
        await option.waitFor({ state: 'visible', timeout: 10000 });
        await option.click();
        console.log(`✅ Selected '${value}' from '${item}' dropdown.`);
        await page.waitForTimeout(3000);
      }

    } catch (error) {
      throw new Error(`❌ Dropdown interaction failed: ${error.message}`);
    }
  }

  // async selectValueFromDropDown(page, item, itemValues) {
  //   try {
  //     // Open dropdown by clicking the corresponding input
  //     const dropdown = page.locator(`//div[text()="${item}"]/following-sibling::div//input`);
  //     await dropdown.waitFor({ state: 'visible', timeout: 20000 });
  //     await dropdown.scrollIntoViewIfNeeded();
  //     await dropdown.click();

  //     await page.waitForTimeout(2000);
  //   maxIndex =6;
  //   const dropdowns = page.locator('input[placeholder="Select"]');
  //   const totalDropdowns = await dropdowns.count();

  //   const safeMaxIndex = Math.min(maxIndex, totalDropdowns - 1);

  //   for (let i = 2; i <= safeMaxIndex; i++) {
  //     const dropdown = dropdowns.nth(i);

  //     try {
  //       await dropdown.waitFor({ state: 'visible', timeout: 5000 });
  //       await dropdown.click();

  //       const options = page.locator('ul[role="listbox"] > li');
  //       await options.first().waitFor({ timeout: 5000 });

  //       const optionCount = await options.count();

  //       if (optionCount > 0) {
  //         // Pick random index from available options
  //         const randomIndex = Math.floor(Math.random() * optionCount);
  //         const option = options.nth(randomIndex);

  //         const optionText = await option.textContent();
  //         await option.scrollIntoViewIfNeeded();
  //         await option.click();

  //         console.log(`✅ Selected random option "${optionText?.trim()}" from dropdown index ${i}`);
  //       } else {
  //         console.log(`⚠️ No options in dropdown index ${i}`);
  //       }

  //       await page.waitForTimeout(500);
  //     } catch (error) {
  //       console.log(`❌ Failed to handle dropdown index ${i}: ${error.message}`);
  //     }
  //   }

  //   } catch (error) {
  //     throw new Error(`❌ Dropdown interaction failed: ${error.message}`);
  //   }
  // }

  // async selectRandomFromItemDropdowns(page, item, maxIndex) {
  //   try {
  //     await page.pause();
  //     // Locate the section (e.g., "Brand", "Category") and get dropdowns under it
  //     const sectionLocator = page.locator(`//div[text()="${item}"]/following-sibling::div`);

  //     await sectionLocator.waitFor({ state: 'visible', timeout: 10000 });

  //     // Now find all dropdowns under that section
  //     // const dropdowns = sectionLocator.locator('input[placeholder="Select"]');
  //     const totalDropdowns = await sectionLocator.count();

  //     console.log("sdfgfg  " + totalDropdowns);

  //     if (totalDropdowns === 0) {
  //       console.log(`⚠️ No dropdowns found under item "${item}"`);
  //       return;
  //     }

  //     // Ensure we don't exceed available dropdowns
  //     const safeMaxIndex = Math.min(maxIndex, totalDropdowns - 1);

  //     for (let i = 2; i <= safeMaxIndex; i++) {
  //       const dropdown = dropdowns.nth(i);

  //       try {
  //         await dropdown.waitFor({ state: 'visible', timeout: 5000 });
  //         await dropdown.scrollIntoViewIfNeeded();
  //         await dropdown.click();

  //         // Wait for and select a random option
  //         const options = page.locator('ul[role="listbox"] > li');
  //         await options.first().waitFor({ timeout: 5000 });

  //         const optionCount = await options.count();

  //         if (optionCount > 0) {
  //           const randomIndex = Math.floor(Math.random() * optionCount);
  //           const option = options.nth(randomIndex);
  //           const optionText = await option.textContent();

  //           await option.scrollIntoViewIfNeeded();
  //           await option.click();

  //           console.log(`✅ Selected "${optionText?.trim()}" from dropdown index ${i} under "${item}"`);
  //         } else {
  //           console.log(`⚠️ No options in dropdown index ${i} under "${item}"`);
  //         }

  //         await page.waitForTimeout(500);
  //       } catch (error) {
  //         console.log(`❌ Failed to handle dropdown index ${i} under "${item}": ${error.message}`);
  //       }
  //     }
  //   } catch (error) {
  //     throw new Error(`❌ Failed to interact with dropdowns under "${item}": ${error.message}`);
  //   }
  // }

  async selectRandomFromItemDropdowns(page, item) {
    try {
      // Open dropdown by clicking the corresponding input
      const dropdown = page.locator(`//div[text()="${item}"]/following-sibling::div//input`);
      await dropdown.waitFor({ state: 'visible', timeout: 20000 });
      await dropdown.scrollIntoViewIfNeeded();
      await dropdown.click();

      await page.waitForTimeout(2000);
      const options = page.locator('ul[role="listbox"] > li');
      await options.first().waitFor({ timeout: 5000 });

      const optionCount = await options.count();

      // maxIndex is the max you want to select till (e.g., 5)
      const maxIndex = 5;

      // Calculate the safe max index, can't exceed last option index (optionCount - 1)
      const safeMaxIndex = Math.min(maxIndex, optionCount - 1);

      // Loop from index 1 up to safeMaxIndex
      for (let index = 1; index <= safeMaxIndex; index++) {
        const option = options.nth(index);
        const optionText = await option.textContent();
        await option.scrollIntoViewIfNeeded();
        await option.click();
        console.log(`✅ Selected option "${optionText?.trim()}" at index ${index}`);
        await page.waitForTimeout(500);
      }
    } catch (error) {
      throw new Error(`❌ Dropdown interaction failed: ${error.message}`);
    }
  }


  async selectItemFromDropDownForUnique(page, parent, item) {
    try {
      // Open dropdown by clicking the corresponding input
      const dropdown = page.locator(`//h6[text()="${parent}"]/parent::div//div[text()="${item}"]/following-sibling::div//input`);
      await dropdown.waitFor({ state: 'visible', timeout: 20000 });
      await dropdown.scrollIntoViewIfNeeded();
      await dropdown.click();

      await page.waitForTimeout(2000);

       const options = page.locator('ul[role="listbox"] > li');
      await options.first().waitFor({ timeout: 5000 });

      const optionCount = await options.count();

      // maxIndex is the max you want to select till (e.g., 6)
      const maxIndex = 5;

      // Calculate the safe max index, can't exceed last option index (optionCount - 1)
      const safeMaxIndex = Math.min(maxIndex, optionCount - 1);

      // Loop from index 1 up to safeMaxIndex
      for (let index = 1; index <= safeMaxIndex; index++) {
        const option = options.nth(index);
        const optionText = await option.textContent();
        await option.scrollIntoViewIfNeeded();
        await option.click();
        console.log(`✅ Selected option "${optionText?.trim()}" at index ${index}`);
        await page.waitForTimeout(500);
      }

      // Iterate over each value and select it
      // for (const value of itemValues) {
      //   const option = page.getByText(value, { exact: true });
      //   await option.waitFor({ state: 'visible', timeout: 10000 });
      //   await option.click();
      //   console.log(`✅ Selected '${value}' from '${item}' dropdown.`);
      //   await page.waitForTimeout(3000);
      // }

    } catch (error) {
      throw new Error(`❌ Dropdown interaction failed: ${error.message}`);
    }
  }

  async selectNextPage(page, pageNum) {
    try {

      const option = page.locator('//div[@class="page "]/button', { hasText: pageNum });
      await option.waitFor({ state: 'visible', timeout: 20000 });
      await option.scrollIntoViewIfNeeded();
      await option.click();
    } catch (error) {
      throw new Error(`❌ Next page interaction failed: ${error.message}`);
    }
  }

  /**
     * 🌍 Select Region
     */
  async selectRegion(page, region) {
    console.log(`System Log -----------------Selecting Profile Button: ${region}`);
    await page.waitForTimeout(10000);
    await page.locator('#TProfile').click();
    await page.waitForTimeout(3000);

    // Click Region Dropdown Button
    console.log(`System Log -----------------Selecting Region Button: ${region}`);
    await page.locator('(//button[@type="button"])[1]').waitFor({ state: 'visible', timeout: 10000 });
    const regionDropdown = page.locator("(//button[@type='button'])[1]");
    await regionDropdown.click();
    await page.waitForTimeout(2000);

    // Get list of region options
    const regionOptions = page.locator("//div[@id='switchTenantElement-list']//li//span[@class='tenant-name']");
    const count = await regionOptions.count();

    let found = false;
    for (let i = 0; i < count; i++) {
      const option = regionOptions.nth(i);
      const text = (await option.textContent()).trim();
      if (text.toLowerCase() === region.toLowerCase()) {
        await option.evaluate(el => el.click()); // JS force click
        console.log(`System Log -----------------Selected Region: ${region}`);
        found = true;
        break;
      }
    }

    if (!found) {
      throw new Error(`❌ Region "${region}" not found in list`);
    }

    // Better: Wait for some dashboard element instead of fixed timeout
    await page.waitForLoadState('networkidle');
    console.log(`✅ Region switched to: ${region}`);
  }

  async CheckRecordingOf() {
    const recordSelector = "(//i[@class='o9con o9con-stop-circle perf-monitor-record'])[1]";
    const recordElements = this.page.locator(recordSelector);

    const count = await recordElements.count();
    if (count > 0) { // ❌ if count is 0, nothing happens
      await recordElements.first().click();
      await this.page.waitForTimeout(3000);
    }
  }


  // Assuming `page` is a Playwright Page object
  async recordingOn() {
    // Wait until the element is visible
    const record = this.page.locator('//a[@id="PerformanceMonitor"]');
    await record.waitFor({ state: 'visible', timeout: 10000 });
    // Click the element
    await record.click();
    // Wait for 4 seconds (similar to Thread.sleep)
    await this.page.waitForTimeout(4000);
  }

}

module.exports = Functions;