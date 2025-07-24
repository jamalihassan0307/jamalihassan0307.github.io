import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";

@Component({
  selector: "app-contact",
  templateUrl: "./contact.component.html",
  styleUrls: ["./contact.component.scss"],
})
export class ContactComponent implements OnInit {
  constructor(private router: Router) {}

  contactProfile = {
    profile: [
      {
        name: "Facebook",
        url: "https://web.facebook.com/profile.php?id=61558862693997",
        iconUrl: "./assets/icons/facebook.svg",
      },
      
      {
        name: "Instagram",
        url: "https://www.instagram.com/jamalihassan0307/",
        iconUrl: "./assets/icons/instagram.svg",
      },
     
    ],
    work: [
      {
        name: "GitHub",
        url: "https://github.com/jamalihassan0307",
        iconUrl: "./assets/icons/github.svg",
      },
     
      {
        name: "Medium",
        url: "https://medium.com/@jamalihassan0307",
        iconUrl: "./assets/icons/medium.svg",
      },
     
    ],
  };

  email = {
    name: "Email",
    url: "mailto:jamalihassan0307@gmail.com",
    iconUrl: "./assets/icons/email.svg",
  };

  vscodeMarketplace = {
    name: "Linkedin",
    url: "https://linkedin.com/in/jamalihassan0307/",
    iconUrl: "./assets/icons/linkedin.svg",
  };
  ngOnInit() {}

  onBackClick() {
    this.router.navigateByUrl("/");
  }
}
