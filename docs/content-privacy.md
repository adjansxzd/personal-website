# T2. Content, privacy and ethics

## Content inventory
| Item | Page | kk | ru | en | Source / owner |
|---|---|---|---|---|---|
| Name (Adilzhan Alzhanov, Latin in all languages, owner's choice) | all | ✓ | ✓ | ✓ | Owner |
| Short introduction, role line, "Now" list | Home | ✓ | ✓ | ✓ | Owner's facts, wording drafted by AI, reviewed by owner |
| Education: KBTU, Information Technologies / Information Systems, 3rd year, since 2024 | About | ✓ | ✓ | ✓ | Owner |
| High school: Kazakh-Turkish Lyceum (now Bilim-Innovation Lyceum No. 1), Karaganda, 2019–2024 | About | ✓ | ✓ | ✓ | Owner |
| Completed subjects: Algorithms and Data Structures, Discrete Structures, Linear Algebra | About | ✓ | ✓ | ✓ | Owner (course names); descriptions = general course content |
| Current subjects: Introduction to ML, Software Engineering; planned: Deep Learning, Computer Vision | About | ✓ | ✓ | ✓ | Owner |
| Extracurricular: organizer/manager of school camps for grades 5–6 | About | ✓ | ✓ | ✓ | Owner |
| Achievements: English and Russian language olympiads (participation) | About | ✓ | ✓ | ✓ | Owner |
| Hobbies: books, football, basketball, table tennis | About | ✓ | ✓ | ✓ | Owner |
| Future plans: ML engineer | About | ✓ | ✓ | ✓ | Owner |
| Project: this website | Projects | ✓ | ✓ | ✓ | Owner |
| Contacts: KBTU email, GitHub profile, Telegram | Contact | ✓ | ✓ | ✓ | Owner |
| Privacy statement | Contact | ✓ | ✓ | ✓ | Written for this site |
| Favicon (network icon, SVG) | all | — | — | — | Drawn in code for this site, MIT with the code |
| Hero network animation | Home | — | — | — | Written for this site (network.js), MIT |
| Portrait photo (football pitch, holding a trophy) | Top of page | alt text in kk/ru/en | | | Owner's own photo, supplied by the owner; cropped to the owner, metadata removed by re-encoding |
| Certificates | — | — | — | — | None published |

## Classification of personal details
| Detail | Class | Reason |
|---|---|---|
| Full name | Public | Needed to identify the site owner |
| University, programme, year of study | Public | Required content |
| High school name and city, years | Public | Required content; city only, no address |
| Course names | Public | Required content |
| Hobbies, camp organizer role, olympiad participation | Public | Required content, no other people named |
| KBTU email (ad_alzhanov@kbtu.kz) | Public | Institutional contact, can be filtered/abandoned after graduation |
| Telegram username | Public | Owner chose it as a contact; username only, no phone |
| Personal Gmail address | Omitted | Personal account; institutional email is enough |
| Phone number, home address, date of birth | Omitted | Brief forbids; not needed |
| Grades, transcripts, student ID, IIN | Omitted | Brief forbids |
| Olympiad results/certificates | Omitted | No document published; claim limited to participation |
| Photo of the owner | Public | Owner chose to publish it. Cropped tightly so that other people in the background are not identifiable; EXIF/location metadata stripped (re-encoded JPEG) |
| GitHub username (adjansxzd) | Public | Professional profile, owner's choice |
| Photos or names of other people (camp participants, classmates, players in the photo background) | Omitted | No permission obtained; background figures cropped out or too small to identify |

## Privacy and ethical risk assessment
| Risk | Assessment | Control |
|---|---|---|
| Oversharing | Medium: student sites often leak phone, address, birth date | Classification above; automated test AT-12 fails the build output if a phone-like number or gmail address appears |
| Copyright | Low: no third-party images, fonts or icons; system fonts only | All assets made for the site; code MIT, personal content all rights reserved |
| False claims | Medium: AI tends to inflate achievements | Only owner-given facts; olympiads stated as participation, not awards; course descriptions limited to standard syllabus topics; owner reviewed all text |
| Bias in generated text | Low–medium: AI drafts can add clichés or one-sided wording, and Kazakh text may read as a literal translation | Neutral first-person wording; owner reviewed kk/ru/en text |
| Account security | Medium: InfinityFree, GitHub and email accounts control the site | Unique passwords and 2FA on GitHub and email; no passwords in repository or submission; FTP password stays out of the repo (.gitignore covers .env) |
| Spam / abuse of contact | Low | No form; institutional email instead of personal one |
| Visitor tracking | None | No cookies, analytics or third-party requests (AT-14) |

## Contact method
The Contact section shows the KBTU email (`mailto:`), the GitHub profile and the Telegram username only. No form, so the site stores no visitor data.
