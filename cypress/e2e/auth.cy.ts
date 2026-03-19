describe('Authentication Flow', () => {
  const user = {
    name: 'Test User',
    email: 'test@example.com',
    password: 'password123',
  };

  beforeEach(() => {
    // Clear localStorage before each test
    cy.clearLocalStorage();
    cy.visit('/');
  });

  it('should redirect unauthenticated users to login', () => {
    cy.url().should('include', '/login');
  });

  it('should allow a user to register', () => {
    cy.visit('/register');
    cy.get('#name').type(user.name);
    cy.get('#email').type(user.email);
    cy.get('#password').type(user.password);
    cy.get('#confirmPassword').type(user.password);
    cy.get('#register-submit').click();

    // Should redirect to login after registration
    cy.url().should('include', '/login');
  });

  it('should fail login with wrong credentials', () => {
    // Register first
    cy.visit('/register');
    cy.get('#name').type(user.name);
    cy.get('#email').type(user.email);
    cy.get('#password').type(user.password);
    cy.get('#confirmPassword').type(user.password);
    cy.get('#register-submit').click();

    // Try login with wrong password
    cy.get('#email').type(user.email);
    cy.get('#password').type('wrongpassword');
    cy.get('#login-submit').click();

    cy.get('#login-error').should('be.visible').and('contain', 'Invalid email or password');
  });

  it('should login successfully with correct credentials', () => {
    // Register first
    cy.visit('/register');
    cy.get('#name').type(user.name);
    cy.get('#email').type(user.email);
    cy.get('#password').type(user.password);
    cy.get('#confirmPassword').type(user.password);
    cy.get('#register-submit').click();

    // Login
    cy.get('#email').type(user.email);
    cy.get('#password').type(user.password);
    cy.get('#login-submit').click();

    // Should be on dashboard
    cy.url().should('include', '/dashboard');
    cy.get('#user-name').should('contain', user.name);
    cy.get('#user-email').should('contain', user.email);
  });

  it('should logout correctly', () => {
    // Register and login
    cy.visit('/register');
    cy.get('#name').type(user.name);
    cy.get('#email').type(user.email);
    cy.get('#password').type(user.password);
    cy.get('#confirmPassword').type(user.password);
    cy.get('#register-submit').click();

    cy.get('#email').type(user.email);
    cy.get('#password').type(user.password);
    cy.get('#login-submit').click();

    // Logout
    cy.get('#logout-btn').click();
    cy.url().should('include', '/login');

    // Try to go back to dashboard
    cy.visit('/dashboard');
    cy.url().should('include', '/login');
  });

  it('should show validation errors on registration', () => {
    cy.visit('/register');
    cy.get('#register-submit').click();

    cy.get('#name-error').should('be.visible').and('contain', 'Name is required');
    cy.get('#email-error').should('be.visible').and('contain', 'Email is required');
    cy.get('#password-error').should('be.visible').and('contain', 'Password is required');
  });
});
