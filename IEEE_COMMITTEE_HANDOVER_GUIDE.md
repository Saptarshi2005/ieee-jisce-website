# Annual IEEE Student Branch Committee Handover Guide
## JIS College of Engineering (STB 98451)

This document establishes the official governance protocol for transferring custody, credentials, and digital assets of the **IEEE SB JISCE Website** from the outgoing executive committee to the incoming executive committee at the conclusion of each academic year.

---

## 1. Golden Rule of Institutional Continuity

> [!IMPORTANT]
> **No critical digital asset (domain name, hosting account, GitHub repository, or database) should ever depend permanently on a single graduating student's personal email account.**
> 
> All accounts must be tied to the official institutional IEEE Student Branch email address:
> `ieee.sb@jisce.ac.in` (or the Faculty Counselor's official email: `counselor.ieee@jisce.ac.in`).

---

## 2. Step-by-Step Annual Handover Checklist

The outgoing Chairperson, Secretary, and Webmaster must execute these steps jointly with the incoming executive leadership under the supervision of the Branch Counselor:

```mermaid
flowchart TD
    Step1["Step 1: Download Full Database Backup"]
    Step2["Step 2: Archive Outgoing Committee Tenure"]
    Step3["Step 3: Provision Incoming Officers"]
    Step4["Step 4: Rotate Master Admin Passwords"]
    Step5["Step 5: Transfer Cloud & Hosting Accounts"]
    Step6["Step 6: Update Official Contact Coordinates"]
    Step7["Step 7: Sign & Archive Handover Certificate"]

    Step1 --> Step2 --> Step3 --> Step4 --> Step5 --> Step6 --> Step7
```

### Step 1: Export Complete Website Backup
1. The outgoing Webmaster logs into `/admin`.
2. Navigate to **Backup & Restore**.
3. Click **Download Backup (.json)**.
4. Save the timestamped backup file to the shared **IEEE SB JISCE Google Drive Archive** (`Archive/Website_Backups/AY_2025_2026/`).

### Step 2: Archive the Outgoing Committee
1. Navigate to **Executive Committee** in the Admin Console.
2. Verify that all outgoing members have their academic tenure explicitly marked (e.g. `2025-2026`).
3. Set the **Tenure Selector** on the public website to default to the incoming academic year (e.g., `2026-2027`).

### Step 3: Register Incoming Committee Officers
1. In **Executive Committee**, click **+ Add Committee Member**.
2. Add the incoming:
   - Chairperson
   - Vice Chairperson
   - Secretary
   - Treasurer
   - IEEE Computer Society Chapter Chair
   - IEEE Robotics & Automation Society (RAS) Lead
   - IEEE Women in Engineering (WIE) Affinity Group Lead
   - Webmaster & Media Coordinator
3. Upload their professional headshot photographs and add their department, year of study, IEEE Member IDs, and LinkedIn links.

### Step 4: Rotate Administrative Credentials
1. In the Admin Console, navigate to **Committee Handover**.
2. Create dedicated accounts for incoming leadership:
   - **Incoming Chairperson:** Super Administrator role
   - **Incoming Webmaster:** Content Editor role
   - **Incoming Secretary:** Content Editor role
3. Rotate the master password for the primary `ieee_admin` account.
4. Test logging in with the new credentials before revoking outgoing student access.

### Step 5: Transfer Cloud & Hosting Custody
Ensure the incoming Webmaster and Secretary have access to:
- **GitHub Repository:** Add incoming leaders as repository Collaborators/Admins at `github.com/ieee-jisce/`.
- **Hosting Account (Render / Netlify / Vercel):** Ensure the primary account email is `ieee.sb@jisce.ac.in`.
- **Google Workspace / Drive:** Transfer ownership of event photo folders and registration spreadsheets.

### Step 6: Update Official Contact Coordinates
1. In the Admin Console, navigate to **Website Settings & Stats**.
2. Update the phone numbers and contact coordinators to the incoming committee representatives.
3. Verify that the social media handles (LinkedIn, Instagram, YouTube) are current.
4. Click **Save Website Settings**.

### Step 7: Handover Verification Sign-off
Both the outgoing and incoming Chairpersons, along with the Branch Counselor, review and sign the Handover Record (template provided below).

---

## 3. Digital Asset Custody Ledger

| Asset | Current Custodian | Official Recovery Email | Access URL |
|---|---|---|---|
| **Website Admin Console** | Branch Counselor / Chair | `counselor.ieee@jisce.ac.in` | `https://ieee.jisce.ac.in/#admin` |
| **GitHub Organization** | IEEE SB Webmaster | `ieee.sb@jisce.ac.in` | `https://github.com/ieee-jisce` |
| **Hosting Platform (Render/Netlify)** | Branch Counselor | `ieee.sb@jisce.ac.in` | `https://dashboard.render.com` |
| **Subdomain DNS (`ieee.jisce.ac.in`)** | JISCE Campus IT Cell | `itcell@jisce.ac.in` | Campus IT Network Console |
| **IEEE VTools Portal** | Branch Counselor / Secretary | `counselor.ieee@jisce.ac.in` | `https://vtools.ieee.org/` |
| **Google Drive Media Archive** | IEEE Executive Committee | `ieee.sb@jisce.ac.in` | Google Workspace Drive |

---

## 4. Formal Handover Certificate Template

```
======================================================================
     IEEE STUDENT BRANCH — JIS COLLEGE OF ENGINEERING (STB 98451)
            ANNUAL EXECUTIVE COMMITTEE HANDOVER CERTIFICATE
======================================================================

Academic Tenure: AY ____________ to AY ____________
Date of Transfer: ________________________

1. Outgoing Leadership:
   - Outgoing Chairperson:  _______________________  Signature: _______
   - Outgoing Secretary:    _______________________  Signature: _______
   - Outgoing Webmaster:    _______________________  Signature: _______

2. Incoming Leadership:
   - Incoming Chairperson:  _______________________  Signature: _______
   - Incoming Secretary:    _______________________  Signature: _______
   - Incoming Webmaster:    _______________________  Signature: _______

3. Counselor Verification:
   I hereby confirm that administrative custody, credentials, database backups,
   and cloud assets have been successfully transferred to the incoming
   executive officers in accordance with IEEE Region 10 governance policies.

   Branch Counselor: Dr. Bikash Chandra Rout
   Signature: ______________________________  Date: __________________
======================================================================
```
