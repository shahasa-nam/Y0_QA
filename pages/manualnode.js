export class manualnode {
  constructor(page) {
    this.page = page;
  }

  get myworkflow() {
    return this.page.getByRole("button", { name: "My Workflows" });
  }

  get folder() {
    return this.page.getByRole("heading", { name: "playwright" });
  }

  get createworkflow() {
    return this.page.getByRole("button", { name: "Create Workflow" });
  }

  get searchtrigger() {
    return this.page.getByRole("button", { name: "Start with a triggers" });
  }

  get searchfill() {
    return this.page.getByRole("textbox", { name: "Search nodes..." });
  }

  get selecttrigger() {
    return this.page.getByRole("button", {
      name: "Manual Manual Add to start",
    });
  }

  get continuetrigger() {
    return this.page.getByRole("button", { name: "Continue" });
  }

  get nodepanel() {
  return this.page.locator('button:has-text("+")');
}
  
  get searchnode(){
    return this.page.getByRole('textbox', { name: 'Search all nodes...' });
  }

  get searchbitly(){
    return this.page.getByRole('textbox', { name: 'Search all nodes...' });
  }
  
  get getbitleyresource (){
     return this.page.locator('button:has-text("Bitly")');
  }

  get getbitleyoperation (){
     return this.page.getByRole('button', { name: /Create a link/i });
  }
  
  get getcredentials(){
    return this.page.locator('div').filter({ hasText: /^Add Credentials$/ }).nth(1);
  }
  
  get selectcredentials(){
    return this.page.getByText('Bitly oauth2 (1)');
  }
  
  // get getlink(){
  //    return this.page.getByRole('button', { name: 'Link', exact: true });
  // }
  
  // get selectlink(){
  //    return this.page.getByText('Link').nth(4);
  // }

  // get selectlink(){
  //    return this.page.getByRole('button', { name: 'Create a link' });
  // }
  
  // get operation(){
  //   return this.page.getByText('Create a link').nth(3);
  // }

  get gettext(){
    return this.page.getByRole('textbox');
  }

get accesstext(){
    return this.page.getByRole('textbox');
  }
  get enterlink(){
    return this.page.getByRole('textbox');
  }
 
  get testflow(){
    return this.locator('#reka-splitter-panel-v-83').getByRole('button', { name: 'Test Flow' });
  }
  
  async workflow() {
    await this.myworkflow.click();
    await this.page.waitForTimeout(2000);
    await this.folder.click();
    await this.page.waitForTimeout(2000);
    await this.createworkflow.click();
    await this.page.waitForTimeout(2000);
    await this.searchtrigger.click();
    await this.page.waitForTimeout(2000);
    await this.searchfill.fill("Manual");
    await this.page.waitForTimeout(2000);
    await this.selecttrigger.click();
    await this.page.waitForTimeout(2000);
    await this.continuetrigger.click();
    await this.page.waitForTimeout(2000);
    await this.nodepanel.click();
    await this.page.waitForTimeout(2000);
    await this.searchnode.click();
    await this.page.waitForTimeout(2000);
    await this.searchbitly.fill('Bitly');
    await this.page.waitForTimeout(2000);
    await this.getbitleyresource.click();
    await this.page.waitForTimeout(2000);
    await this.getbitleyoperation.click();
    await this.getcredentials.click();
    await this.page.waitForTimeout(2000);
    await this.selectcredentials.click();
    await this.gettext.click();
    await this.accesstext.click();
    await this.enterlink.fill('https://www.linkedin.com/in/namrata-shahasane-06a535201/');
    await this.page.waitForTimeout(2000);
    await this.testflow.click();
  }
}
