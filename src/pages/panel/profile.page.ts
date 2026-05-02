import { Locator, Page } from "@playwright/test";
import { Steps } from "../../utils/step.decorator";

export class ProfilePage {
    readonly page: Page;

    readonly fullNameInput: Locator;
    readonly currentPasswordInput: Locator;
    readonly newPasswordInput: Locator;
    readonly confirmNewPasswordInput: Locator;

    readonly saveChangesButton: Locator;
    readonly updatePasswordButton: Locator;
    readonly logoutAllDevicesButton: Locator;
    readonly deleteAccountButton: Locator;
    readonly deleteAccountModalPasswordInput: Locator;
    readonly deleteAccountModalConfirmTextInput: Locator;
    readonly deleteAccountModalConfirmDeleteButton: Locator;
    readonly deleteAccountModalCancelButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.fullNameInput = page.getByRole('textbox', { name: 'Tu nombre completo' });
        this.currentPasswordInput = page.getByRole('textbox').nth(2);
        this.newPasswordInput = page.getByRole('textbox').nth(3);
        this.confirmNewPasswordInput = page.getByRole('textbox').nth(4);

        this.saveChangesButton = page.getByRole('button', { name: 'Guardar cambios' });
        this.updatePasswordButton = page.getByRole('button', { name: 'Actualizar contraseña' });
        this.logoutAllDevicesButton = page.getByRole('button', { name: 'Cerrar sesión' });
        this.deleteAccountButton = page.getByRole('button', { name: 'Eliminar cuenta' });
        this.deleteAccountModalPasswordInput = page.getByRole('textbox', { name: '••••••••' });
        this.deleteAccountModalConfirmTextInput = page.getByRole('textbox', { name: 'ELIMINAR' });
        this.deleteAccountModalConfirmDeleteButton = page.getByRole('button', { name: 'Eliminar definitivamente' });
        this.deleteAccountModalCancelButton = page.getByRole('button', { name: 'Cancelar' });
    }

    @Steps('Fill full name')
    async fillFullName(fullName: string) {
        await this.fullNameInput.fill(fullName);
    }

    @Steps('Fill password form')
    async fillPasswordForm(currentPassword: string, newPassword: string, confirmPassword: string) {
        await this.currentPasswordInput.fill(currentPassword);
        await this.newPasswordInput.fill(newPassword);
        await this.confirmNewPasswordInput.fill(confirmPassword);
    }

    @Steps('Click save profile changes')
    async clickSaveChanges() {
        await this.saveChangesButton.click();
    }

    @Steps('Click update password')
    async clickUpdatePassword() {
        await this.updatePasswordButton.click();
    }

    @Steps('Click logout all devices')
    async clickLogoutAllDevices() {
        await this.logoutAllDevicesButton.click();
    }

    @Steps('Click delete account')
    async clickDeleteAccount() {
        await this.deleteAccountButton.click();
    }

    @Steps('Fill delete account modal form')
    async fillDeleteAccountModal(currentPassword: string, confirmationText = 'ELIMINAR') {
        await this.deleteAccountModalPasswordInput.fill(currentPassword);
        await this.deleteAccountModalConfirmTextInput.fill(confirmationText);
    }

    @Steps('Confirm delete account from modal')
    async clickConfirmDeleteAccount() {
        await this.deleteAccountModalConfirmDeleteButton.click();
    }

    @Steps('Cancel delete account modal')
    async clickCancelDeleteAccount() {
        await this.deleteAccountModalCancelButton.click();
    }
}