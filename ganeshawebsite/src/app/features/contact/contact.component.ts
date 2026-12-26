import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http'; // Importez HttpClient

import emailjs  from '@emailjs/browser';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LanguageService } from 'src/app/core/services/language.service';
import { PageHeaderComponent } from 'src/app/shared/ui/page-header/page-header.component';
import { ButtonComponent } from 'src/app/shared/ui/button/button.component';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ReactiveFormsModule, TranslateModule, PageHeaderComponent, ButtonComponent]
})
export class ContactComponent {
  contactForm: FormGroup;
  remainingCharacters = 500;
  isSubmitted = false;
  isLoadingAlexis = true;
  translationsLoaded = false;
  currentLang: string = 'en';

  constructor(private fb: FormBuilder, private http: HttpClient, private translate: TranslateService, private languageService: LanguageService) { // Injectez HttpClient
    this.contactForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(500)]],
    });
    this.translationsLoaded = false;
    this.languageService.currentLang$.subscribe((lang) => {
      this.currentLang = lang;
      this.translationsLoaded = false;
      this.translate.use(lang); // Mettre Ã  jour la langue dans ngx-translate
    });

    this.translate.get('MENU.contact').subscribe(() => {
      this.translationsLoaded = true;
    });


    this.translate.onLangChange.subscribe(() => {
      this.translationsLoaded = true;
    });
  }

  updateCharacterCount(): void {
    const message = this.contactForm.get('message')?.value || '';
    this.remainingCharacters = 500 - message.length;
  }

  onSubmit(): void {
    if (this.contactForm.valid) {
      // Simuler un appel API avec un dÃ©lai
      setTimeout(() => {
        this.isSubmitted = true;
        // Remplacez l'appel par HttpClient.post() pour envoyer les donnÃ©es
        this.sendContactForm();
      }, 1000);
    } else {
      // Le bouton reste toujours actif (aucun état grisé) : au clic sur
      // un formulaire incomplet, afficher les erreurs des champs.
      this.contactForm.markAllAsTouched();
    }
  }

  sendContactForm(): void {
    const formData = {
      firstName: this.contactForm.get('firstName')?.value,
      lastName: this.contactForm.get('lastName')?.value,
      email: this.contactForm.get('email')?.value,
      subject: this.contactForm.get('subject')?.value,
      message: this.contactForm.get('message')?.value,
    };

    // Utilisez EmailJS avec un try-catch pour capturer les erreurs
    try {
      emailjs.init('5MiMPyULOmdyKe92o');
      emailjs.send("service_pvbdhsy", "template_cmgvgtk", {
        from_name: "Ganesha OVH",
        to_name: "Alexis Degraeve",
        firstname: formData.firstName,
        lastname: formData.lastName,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      })
      .then(response => {
        console.log('Message sent successfully:', response);
      })
      .catch(error => {
        console.error('Error sending message with EmailJS:', error);
      });
    } catch (error) {
      console.error('Error processing with EmailJS:', error);
    }
  }

  resetForm(): void {
    this.contactForm.reset();
    this.remainingCharacters = 500;
    this.isSubmitted = false;
  }

  onImageLoadAlexis() {
    this.isLoadingAlexis = false; // L'image est complÃ¨tement chargÃ©e
  }
}
