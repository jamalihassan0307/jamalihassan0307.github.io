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
        url: "https://facebook.com/deyjamalihassan0307",
        iconUrl: "./assets/icons/facebook.svg",
      },
      {
        name: "Twitter",
        url: "https://twitter.com/dey_jamalihassan0307",
        iconUrl: "./assets/icons/twitter.svg",
      },
      {
        name: "Instagram",
        url: "https://www.instagram.com/jamalihassan0307/",
        iconUrl: "./assets/icons/instagram.svg",
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/jamalihassan0307",
        iconUrl: "./assets/icons/linkedin.svg",
      },
    ],
    work: [
      {
        name: "GitHub",
        url: "https://github.com/jamalihassan0307",
        iconUrl: "./assets/icons/github.svg",
      },
      {
        name: "Hackerrank",
        url: "https://hackerrank.com/jamalihassan0307",
        iconUrl: "./assets/icons/hackerrank.svg",
      },
      {
        name: "Stackoverflow",
        url: "https://stackoverflow.com/story/jamalihassan0307",
        iconUrl: "./assets/icons/stackoverflow.svg",
      },
      {
        name: "Pluralsight",
        url: "https://www.pluralsight.com/profile/jamalihassan0307",
        iconUrl: "./assets/icons/pluralsight.svg",
      },
    ],
  };

  email = {
    name: "Email",
    url: "mailto:jamalihassan0307@outlook.com",
    iconUrl: "./assets/icons/email.svg",
  };

  vscodeMarketplace = {
    name: "VSCode Extension Publisher",
    url: "https://marketplace.visualstudio.com/publishers/jamalihassan0307",
    iconUrl: "./assets/icons/vscode.svg",
  };
  ngOnInit() {}

  onBackClick() {
    this.router.navigateByUrl("/");
  }
}
