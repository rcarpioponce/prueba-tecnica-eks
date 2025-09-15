export class EmailValidator {
    private allowedDomains = ['gmail.com', 'hotmail.com', 'yahoo.es'];
    private emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    isValid(email: string): boolean {
        if (typeof email !== 'string') return false;
        if (
            email.length < 5 ||
            email.length > 100 ||
            !this.emailRegex.test(email)
        ) {
            return false;
        }
        const parts = email.split('@');
        if (parts.length !== 2) return false;
        return this.allowedDomains.includes(parts[1]);
    }
}
