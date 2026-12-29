# 🐾 Pupp's - Pet Care Website

A responsive one-page pet care website made with **HTML, CSS, JavaScript and Bootstrap 5**.
Visitors can see pets, learn about the services, order pet food and book a schedule.

This is a university project (IP Project Final).

![Home page of the Pupp's website](img/screenshot.png)

## Features

- **Responsive design** for desktop, tablet and mobile
- **Booking form** with validation and clear error messages
- **Email validation** in the booking form and the subscribe form
- **Food order buttons** that fill in the booking form automatically
- **Services list** that shows details when a service is clicked
- **Client testimonials** with a next button
- **Article popup** with puppy care tips
- **Works offline**, because all photos, fonts and Bootstrap files are in the project

## Technologies

| Technology | Used for |
|---|---|
| HTML5 | Page structure |
| CSS3 | Colors, layout, animation and responsive design |
| JavaScript | Form validation and interactive parts |
| Bootstrap 5.3.3 | Grid, navbar, dropdown, popup and form styles |
| Bootstrap Icons 1.11.3 | Icons |

## How to run

1. Download or clone the project:

   ```bash
   git clone https://github.com/lamisa-aronno/IP_PROJECT_Final.git
   ```

2. Open the `IP_PROJECT_Final` folder.
3. Double-click `index.html` to open it in a browser.

No installation or internet connection is needed.

## Folder structure

```
IP_PROJECT_Final/
├── index.html      Page content
├── style.css       Our own styles
├── script.js       Form validation and buttons
├── bootstrap/      Bootstrap and Bootstrap Icons files
├── fonts/          Inter and Londrina Solid fonts
└── img/            Photos
```

## Form validation rules

| Field | Rule |
|---|---|
| Full name | Required, at least 3 letters, no numbers |
| Email | Required, must look like `name@gmail.com` |
| Phone | Required, 7 to 15 digits |
| Date | Required, cannot be in the past |
| Pet and service | Required |
| Message | Optional |

## Limitations

This is a front-end project. The forms check the data and show a success message,
but they do not send or save anything. The email check looks at the format only.

## Possible improvements

- Add a backend and database to save bookings
- Send a verification code to the user's email
- Add a shopping cart for pet food

## Credits

- Design inspired by the [Pet Care Website](https://dribbble.com/shots/20506147-Pet-Care-Website) shot by Rylic Studio on Dribbble
- Photos from [Unsplash](https://unsplash.com)
- [Bootstrap](https://getbootstrap.com) and [Bootstrap Icons](https://icons.getbootstrap.com)
- Fonts: Inter and Londrina Solid from [Google Fonts](https://fonts.google.com)
