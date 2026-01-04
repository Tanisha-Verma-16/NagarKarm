# 🏙️ NagarKarm: Next-Gen Municipal HRMS

**NagarKarm** is a blockchain-integrated Human Resource Management System (HRMS) specifically designed for the **Municipal Corporation of Delhi (MCD)**. It bridges the gap between field-level municipal workers and administrative oversight through transparency, accountability, and motivation.

---

## 🚀 The Core Necessity: Why Delhi?

Managing a workforce in a city of 30 million requires more than traditional registers. **NagarKarm** aligns with the **Digital India** vision by turning the mobile phone into a tool for governance. It solves the "Ghost Worker" problem and ensures that Delhi’s frontline heroes are rewarded for their actual presence on the ground.

---

## ✨ Features: The User App

### 📍 Geo-Tagged Smart Attendance

The hallmark of the app is the **Slide to Clock-In** feature.

* **Geo-Fencing:** The app uses real-time GPS tracking to ensure the worker is physically within their assigned **MCD Zone**.
* **Blockchain Verification:** Once the location is verified, the attendance is logged as a "Location Verified" event on the chain, making it impossible to tamper with or fake.

### 🪙 Gamified Work Rewards (MCD Coins)

To boost morale and productivity, we introduced a **Gamification System**.

* **Earning:** Workers earn **MCD Coins** for punctuality, completing assigned tasks, and maintaining long attendance streaks.
* **Redemption:** These coins can be spent in the in-app store for tangible benefits like **Extra Leave Days**, fuel vouchers, or uniform upgrades.

---

## ✨ Features: The Admin Dashboard

### 🤖 Nagar Sahayak (AI Chatbot)

The admin interface features **Nagar Sahayak**, an intelligent AI assistant. Admins can ask questions like *"What is the attendance percentage in Zone 14 today?"* or *"Summarize pending grievances,"* getting instant answers without digging through spreadsheets.

### ⛓️ Genesis Block Recruitment

Every worker’s journey starts with the **Recruitment Form**.

* When an admin hires a new employee, the system generates a **"Genesis Block"** on the ledger.
* This block initializes the **Digital Service Book**, which is then mirrored on the employee's mobile app. This ensures a permanent, unchangeable record of service from day one.

### 💳 Automated Payroll

By connecting the **Geo-Tagged Attendance** data directly to the **Payroll Module**, the system calculates salaries automatically. This ensures that payments are 100% accurate and based on verified field presence.

### 📢 Grievance Redressal (Emphasis)

The heart of the admin system is the **Grievance Management** portal. It allows workers to report issues like:

* Salary discrepancies
* Workplace harassment
* Equipment shortages
These grievances are tracked with high priority, ensuring the administration is held accountable for the welfare of its workers.

---

## 🛠️ Technical Architecture

* **Frontend:** Flutter (Mobile) & React (Admin Web)
* **Backend:** Node.js with AI Integration (Gemini/OpenAI)
* **Ledger:** Blockchain (Hyperledger/Ethereum) for the **Service Book** and **Attendance Ledger**
* **Database:** MongoDB for real-time dashboard analytics

---

## 📂 Project Structure

```text
├── app/                # Mobile application (User side)
│   ├── attendance/     # Geo-fencing & Blockchain logging
│   └── rewards/        # MCD Coin wallet & store logic
├── admin-portal/       # Web dashboard (Management side)
│   ├── recruitment/    # Genesis Block generation
│   └── grievances/     # Worker complaint tracking
└── smart-contracts/    # Logic for the Service Book & Attendance

```

---

## 🏁 Conclusion

**NagarKarm** isn't just an HR tool—it’s a transparency engine. By combining the security of blockchain with the engagement of gamification, we are building a smarter, cleaner, and more accountable Delhi.

---

**NagarKarm** — *Empowering the worker, Optimizing the city.*
