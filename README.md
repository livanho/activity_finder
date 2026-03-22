# Activity Finder
A simple web application that integrates with the **Bored API** to help users find fun activities based on filters such as participants and activity type.

---

## 📌 Project Overview  
This project fulfills the assignment requirement of integrating a third-party API from the official **Public APIs directory**.  
Chosen API: **Bored API** (No authentication required)

API Reference:  
- https://www.boredapi.com/api/activity  
- Listed in the "public-apis" GitHub directory under "Entertainment" (No Auth)

---

## 🚀 Features
- Fetches random activities from the Bored API  
- Optional filters:
  - Participants
  - Activity type
- Displays the suggested activity
- Handles errors and missing data gracefully

---

## 🛠️ Technologies Used  
- HTML  
- CSS  
- Vanilla JavaScript (Fetch API)  

---

## 📂 Installation & Setup

1. Clone this repository:
git clone <YOUR_REPO_URL>

2. Open the project folder and launch the app:
- Simply double-click `index.html`
- No backend server required

---

## 🔌 API Usage

### Endpoint

GET https://www.boredapi.com/api/activity

### With Query Parameters

GET https://www.boredapi.com/api/activity?participants=1&type=education

### Example JSON Response:
```json
{
  "activity": "Learn how to make a website",
  "type": "education",
  "participants": 1,
  "price": 0.1
}
```

---

## 🧪 Test Cases

### ✅ Normal Test Cases

**Participants = 1**  
Expected: Returns a valid activity.

**Type = "education"**  
Expected: Returns an educational activity.

**Participants = 2, Type = "social"**  
Expected: A social activity for 2 people.

### ⚠️ Edge Cases

**Participants = 0**  
Expected: Error or "No activity found".

**Type = "unknownvalue"**  
Expected: "No activity found".

**Network disconnected**  
Expected: "Error fetching activity"