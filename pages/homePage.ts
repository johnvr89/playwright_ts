import { type Locator, type Page } from '@playwright/test';


export class HomePage {

  readonly page: Page;

  readonly title: Locator;
  private readonly logoutButton: Locator;
  private readonly menuButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.title         = page.getByText('Products');
    this.menuButton    = page.locator('#react-burger-menu-btn');
    this.logoutButton  = page.locator('#logout_sidebar_link');
  }

  
  async selectProduct(productName: string) {
    await this.page
      .locator('.inventory_item_name', { hasText: productName })
      .click();
  }


  async logout() {
    await this.menuButton.click();
    await this.logoutButton.click();
    
  }

}
