export class Login{
    constructor(page){
        this.page=page
        this.usn=page.locator("#user-name")
        this.pwd=page.locator("#password")
        this.btn=page.locator("#login-button")
    }
}
