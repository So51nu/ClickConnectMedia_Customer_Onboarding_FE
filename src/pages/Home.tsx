// // import { useMemo, useState } from 'react'
// // import './Home.css'

// // type StepNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7

// // type FormData = {
// //   orgName: string
// //   orgPAN: string
// //   orgAddress: string
// //   incorpNo: string
// //   incorpDate: string
// //   businessNature: string
// //   gstNumber: string
// //   billingAddress: string
// //   tanNumber: string
// //   orgEmail: string
// //   orgWebsite: string
// //   orgContact: string
// //   orgAltContact: string

// //   authName: string
// //   authPAN: string
// //   authDesignation: string
// //   authDOB: string
// //   authMobile: string
// //   authEmail: string
// //   authNationality: string
// //   correspondenceAddress: string
// //   authLetter: boolean
// //   idProof: boolean
// //   authPanFront: File | null
// //   authPanBack: File | null
// //   authAadhaarFront: File | null
// //   authAadhaarBack: File | null

// //   services: string[]

// //   digitalRequirements: boolean
// //   digitalNotes: boolean

// //   communicationCompliance: boolean

// //   termsAgreement: boolean

// //   applicantName: string
// //   applicantDate: string
// //   applicantSignatureFile: File | null
// //   companySignatory: string
// //   companyDate: string
// //   companySignatureFile: File | null
// // }

// // type Errors = Partial<Record<keyof FormData | 'serviceError', string>>

// // const TOTAL_STEPS = 7

// // function todayISODate() {
// //   return new Date().toISOString().split('T')[0] ?? ''
// // }

// // function isValidEmail(email: string) {
// //   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// //   return emailRegex.test(email)
// // }

// // function bumpGroup(el: HTMLElement | null, bump: boolean) {
// //   if (!el) return
// //   el.style.transform = bump ? 'translateY(-5px)' : 'translateY(0)'
// //   el.style.transition = 'transform 0.3s ease'
// // }

// // export default function Home() {
// //   const initialData = useMemo<FormData>(() => {
// //     const today = todayISODate()
// //     return {
// //       orgName: '',
// //       orgPAN: '',
// //       orgAddress: '',
// //       incorpNo: '',
// //       incorpDate: '',
// //       businessNature: '',
// //       gstNumber: '',
// //       billingAddress: '',
// //       tanNumber: '',
// //       orgEmail: '',
// //       orgWebsite: '',
// //       orgContact: '',
// //       orgAltContact: '',

// //       authName: '',
// //       authPAN: '',
// //       authDesignation: '',
// //       authDOB: '',
// //       authMobile: '',
// //       authEmail: '',
// //       authNationality: '',
// //       correspondenceAddress: '',
// //       authLetter: false,
// //       idProof: false,
// //       authPanFront: null,
// //       authPanBack: null,
// //       authAadhaarFront: null,
// //       authAadhaarBack: null,

// //       services: [],

// //       digitalRequirements: false,
// //       digitalNotes: false,

// //       communicationCompliance: false,

// //       termsAgreement: false,

// //       applicantName: '',
// //       applicantDate: today,
// //       applicantSignatureFile: null,
// //       companySignatory: '',
// //       companyDate: today,
// //       companySignatureFile: null,
// //     }
// //   }, [])

// //   const [currentStep, setCurrentStep] = useState<StepNumber>(1)
// //   const [data, setData] = useState<FormData>(initialData)
// //   const [errors, setErrors] = useState<Errors>({})
// //   const [submitted, setSubmitted] = useState(false)

// //   const progressPercentage = ((currentStep - 1) / (TOTAL_STEPS - 1)) * 100

// //   function validateStep(step: StepNumber) {
// //     const nextErrors: Errors = {}

// //     switch (step) {
// //       case 1: {
// //         if (!data.orgName.trim()) nextErrors.orgName = 'Organization name is required'
// //         if (!data.orgPAN.trim()) nextErrors.orgPAN = 'PAN is required'
// //         if (!data.orgAddress.trim()) nextErrors.orgAddress = 'Registered address is required'
// //         if (!data.businessNature.trim()) nextErrors.businessNature = 'Nature of business is required'
// //         if (!data.billingAddress.trim()) nextErrors.billingAddress = 'Billing address is required'
// //         if (!data.orgEmail.trim() || !isValidEmail(data.orgEmail)) nextErrors.orgEmail = 'Valid email is required'
// //         if (!data.orgContact.trim()) nextErrors.orgContact = 'Contact number is required'
// //         break
// //       }
// //       case 2: {
// //         if (!data.authName.trim()) nextErrors.authName = 'Authorized person name is required'
// //         if (!data.authPAN.trim()) nextErrors.authPAN = 'PAN is required'
// //         if (!data.authDesignation.trim()) nextErrors.authDesignation = 'Designation is required'
// //         if (!data.authDOB) nextErrors.authDOB = 'Date of birth is required'
// //         if (!data.authMobile.trim()) nextErrors.authMobile = 'Mobile number is required'
// //         if (!data.authEmail.trim() || !isValidEmail(data.authEmail)) nextErrors.authEmail = 'Valid email is required'
// //         if (!data.authNationality.trim()) nextErrors.authNationality = 'Nationality is required'
// //         if (!data.correspondenceAddress.trim())
// //           nextErrors.correspondenceAddress = 'Correspondence address is required'
// //         if (!data.authPanFront) nextErrors.authPanFront = 'PAN card front image is required'
// //         if (!data.authPanBack) nextErrors.authPanBack = 'PAN card back image is required'
// //         if (!data.authAadhaarFront) nextErrors.authAadhaarFront = 'Aadhaar card front image is required'
// //         if (!data.authAadhaarBack) nextErrors.authAadhaarBack = 'Aadhaar card back image is required'
// //         break
// //       }
// //       case 3: {
// //         if (data.services.length === 0) nextErrors.serviceError = 'Please select at least one service'
// //         break
// //       }
// //       case 4: {
// //         if (!data.digitalRequirements) nextErrors.digitalRequirements = 'You must confirm the requirements'
// //         if (!data.digitalNotes) nextErrors.digitalNotes = 'You must acknowledge the key notes'
// //         break
// //       }
// //       case 5: {
// //         if (!data.communicationCompliance)
// //           nextErrors.communicationCompliance = 'You must confirm compliance with communication requirements'
// //         break
// //       }
// //       case 6: {
// //         if (!data.termsAgreement) nextErrors.termsAgreement = 'You must accept the terms and conditions'
// //         break
// //       }
// //       case 7: {
// //         if (!data.applicantName.trim()) nextErrors.applicantName = 'Applicant name is required'
// //         if (!data.applicantDate) nextErrors.applicantDate = 'Date is required'
// //         if (!data.applicantSignatureFile) nextErrors.applicantSignatureFile = 'Applicant signature image is required'
// //         if (!data.companySignatureFile)
// //           nextErrors.companySignatureFile = 'Company authorized signatory signature image is required'
// //         break
// //       }
// //     }

// //     setErrors(nextErrors)
// //     return Object.keys(nextErrors).length === 0
// //   }

// //   function navigateToStep(step: StepNumber) {
// //     setErrors({})
// //     setCurrentStep(step)
// //   }

// //   function handleNext(next: StepNumber) {
// //     if (validateStep(currentStep)) navigateToStep(next)
// //   }

// //   function toggleService(value: string) {
// //     setData((prev) => {
// //       const exists = prev.services.includes(value)
// //       return {
// //         ...prev,
// //         services: exists ? prev.services.filter((s) => s !== value) : [...prev.services, value],
// //       }
// //     })
// //   }

// //   function resetAll() {
// //     setSubmitted(false)
// //     setCurrentStep(1)
// //     setErrors({})
// //     setData(initialData)
// //   }
// // async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
// //   e.preventDefault()
// //   if (!validateStep(currentStep)) return

// //   try {
// //     const fd = new FormData()

// //     // Text fields
// //     Object.entries(data).forEach(([k, v]) => {
// //       if (v === null || v === undefined) return
// //       if (Array.isArray(v)) {
// //         // services list
// //         if (k === "services") v.forEach((s) => fd.append("services", s))
// //         return
// //       }
// //       if (v instanceof File) return
// //       if (typeof v === "boolean") fd.append(k, v ? "true" : "false")
// //       else fd.append(k, String(v))
// //     })

// //     // Files
// //     if (data.authPanFront) fd.append("authPanFront", data.authPanFront)
// //     if (data.authPanBack) fd.append("authPanBack", data.authPanBack)
// //     if (data.authAadhaarFront) fd.append("authAadhaarFront", data.authAadhaarFront)
// //     if (data.authAadhaarBack) fd.append("authAadhaarBack", data.authAadhaarBack)
// //     if (data.applicantSignatureFile) fd.append("applicantSignatureFile", data.applicantSignatureFile)
// //     if (data.companySignatureFile) fd.append("companySignatureFile", data.companySignatureFile)

// //     const res = await fetch(`${import.meta.env.VITE_API_BASE || "http://localhost:8000"}/api/applications/`, {
// //       method: "POST",
// //       body: fd,
// //     })

// //     if (!res.ok) {
// //       const err = await res.json().catch(() => ({}))
// //       alert("Submit failed: " + JSON.stringify(err))
// //       return
// //     }

// //     const out = await res.json()
// //     setSubmitted(true)

// //     // Auto download PDF after submit
// //     const pdfUrl = `${import.meta.env.VITE_API_BASE || "http://localhost:8000"}${out.pdf_url}`
// //     window.open(pdfUrl, "_blank")
// //   } catch (err: any) {
// //     alert("Submit failed: " + (err?.message || "Unknown error"))
// //   }
// // }


// //   function handleDownload() {
// //     const exportData = {
// //       ...data,
// //       authPanFront: data.authPanFront?.name ?? null,
// //       authPanBack: data.authPanBack?.name ?? null,
// //       authAadhaarFront: data.authAadhaarFront?.name ?? null,
// //       authAadhaarBack: data.authAadhaarBack?.name ?? null,
// //       applicantSignatureFile: data.applicantSignatureFile?.name ?? null,
// //       companySignatureFile: data.companySignatureFile?.name ?? null,
// //     }

// //     const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' })
// //     const url = URL.createObjectURL(blob)
// //     const a = document.createElement('a')
// //     a.href = url
// //     a.download = 'application-details.json'
// //     document.body.appendChild(a)
// //     a.click()
// //     a.remove()
// //     URL.revokeObjectURL(url)
// //   }

// //   return (
// //     <div className="container">
// //       <div className="header">
// //         <div className="header-logo">
// //           <i className="fas fa-broadcast-tower"></i>
// //           <div>
// //             <h1>Click Connect Media Pvt. Ltd.</h1>
// //             <p>Digital Marketing & Communication Services</p>
// //           </div>
// //         </div>
// //         <div className="company-info">
// //           <p>Office No 301, B Wing, Kemp Plaza, Malad, Mindspace, Malad West</p>
// //           <p>Mumbai, Maharashtra 400064</p>
// //           <p>info@clickconnectmedia.in | www.clickconnectmedia.in</p>
// //           <p>+91 9892631244</p>
// //         </div>
// //       </div>

// //       <div className="form-container">
// //         <div className="progress-bar">
// //           <div className="progress-line" style={{ width: submitted ? '100%' : `${progressPercentage}%` }}></div>

// //           {(
// //             [
// //               { n: 1, label: 'Organization Details' },
// //               { n: 2, label: 'Authorized Signatory' },
// //               { n: 3, label: 'Services Required' },
// //               { n: 4, label: 'Digital Marketing' },
// //               { n: 5, label: 'Communication Services' },
// //               { n: 6, label: 'Terms & Conditions' },
// //               { n: 7, label: 'Undertaking' },
// //             ] as const
// //           ).map((s) => {
// //             const isActive = !submitted && currentStep === s.n
// //             const isCompleted = submitted || (!isActive && s.n < currentStep)
// //             return (
// //               <div
// //                 key={s.n}
// //                 className={`step${isActive ? ' active' : ''}${isCompleted ? ' completed' : ''}`}
// //                 data-step={s.n}
// //               >
// //                 <div className="step-circle">{s.n}</div>
// //                 <div className="step-label">{s.label}</div>
// //               </div>
// //             )
// //           })}
// //         </div>

// //         {!submitted ? (
// //           <form id="cafForm" onSubmit={onSubmit}>
// //             <div className={`form-step${currentStep === 1 ? ' active' : ''}`} id="step1">
// //               <h2 className="form-title">A. Organization Details</h2>

// //               <div className="note-box">
// //                 <i className="fas fa-info-circle"></i> Version: Feb 2026 | Applicable to Digital Marketing and
// //                 Communication Services
// //               </div>

// //               <div className="form-row">
// //                 <div className="form-group">
// //                   <label htmlFor="orgName">Name of Organization *</label>
// //                   <input
// //                     type="text"
// //                     id="orgName"
// //                     className={`form-control${errors.orgName ? ' has-error' : ''}`}
// //                     value={data.orgName}
// //                     onChange={(e) => setData((p) => ({ ...p, orgName: e.target.value }))}
// //                     required
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   />
// //                   <div className="error-message" style={{ display: errors.orgName ? 'block' : 'none' }}>
// //                     {errors.orgName ?? 'Organization name is required'}
// //                   </div>
// //                 </div>

// //                 <div className="form-group">
// //                   <label htmlFor="orgPAN">PAN (Entity) *</label>
// //                   <input
// //                     type="text"
// //                     id="orgPAN"
// //                     className={`form-control${errors.orgPAN ? ' has-error' : ''}`}
// //                     value={data.orgPAN}
// //                     onChange={(e) => setData((p) => ({ ...p, orgPAN: e.target.value }))}
// //                     required
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   />
// //                   <div className="error-message" style={{ display: errors.orgPAN ? 'block' : 'none' }}>
// //                     {errors.orgPAN ?? 'PAN is required'}
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="form-row">
// //                 <div className="form-group">
// //                   <label htmlFor="orgAddress">Registered Address (Entity) *</label>
// //                   <textarea
// //                     id="orgAddress"
// //                     className={`form-control${errors.orgAddress ? ' has-error' : ''}`}
// //                     rows={3}
// //                     value={data.orgAddress}
// //                     onChange={(e) => setData((p) => ({ ...p, orgAddress: e.target.value }))}
// //                     required
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   ></textarea>
// //                   <div className="error-message" style={{ display: errors.orgAddress ? 'block' : 'none' }}>
// //                     {errors.orgAddress ?? 'Registered address is required'}
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="form-row">
// //                 <div className="form-group">
// //                   <label htmlFor="incorpNo">Incorporation Number</label>
// //                   <input
// //                     type="text"
// //                     id="incorpNo"
// //                     className="form-control"
// //                     value={data.incorpNo}
// //                     onChange={(e) => setData((p) => ({ ...p, incorpNo: e.target.value }))}
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   />
// //                 </div>

// //                 <div className="form-group">
// //                   <label htmlFor="incorpDate">Incorporation Date</label>
// //                   <input
// //                     type="date"
// //                     id="incorpDate"
// //                     className="form-control"
// //                     value={data.incorpDate}
// //                     onChange={(e) => setData((p) => ({ ...p, incorpDate: e.target.value }))}
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   />
// //                 </div>
// //               </div>

// //               <div className="form-row">
// //                 <div className="form-group">
// //                   <label htmlFor="businessNature">Nature of Business *</label>
// //                   <input
// //                     type="text"
// //                     id="businessNature"
// //                     className={`form-control${errors.businessNature ? ' has-error' : ''}`}
// //                     value={data.businessNature}
// //                     onChange={(e) => setData((p) => ({ ...p, businessNature: e.target.value }))}
// //                     required
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   />
// //                   <div className="error-message" style={{ display: errors.businessNature ? 'block' : 'none' }}>
// //                     {errors.businessNature ?? 'Nature of business is required'}
// //                   </div>
// //                 </div>

// //                 <div className="form-group">
// //                   <label htmlFor="gstNumber">GST No.</label>
// //                   <input
// //                     type="text"
// //                     id="gstNumber"
// //                     className="form-control"
// //                     value={data.gstNumber}
// //                     onChange={(e) => setData((p) => ({ ...p, gstNumber: e.target.value }))}
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   />
// //                 </div>
// //               </div>

// //               <div className="form-row">
// //                 <div className="form-group">
// //                   <label htmlFor="billingAddress">Billing Address (with Pincode) *</label>
// //                   <textarea
// //                     id="billingAddress"
// //                     className={`form-control${errors.billingAddress ? ' has-error' : ''}`}
// //                     rows={3}
// //                     value={data.billingAddress}
// //                     onChange={(e) => setData((p) => ({ ...p, billingAddress: e.target.value }))}
// //                     required
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   ></textarea>
// //                   <div className="error-message" style={{ display: errors.billingAddress ? 'block' : 'none' }}>
// //                     {errors.billingAddress ?? 'Billing address is required'}
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="form-row">
// //                 <div className="form-group">
// //                   <label htmlFor="tanNumber">TAN No. (If applicable)</label>
// //                   <input
// //                     type="text"
// //                     id="tanNumber"
// //                     className="form-control"
// //                     value={data.tanNumber}
// //                     onChange={(e) => setData((p) => ({ ...p, tanNumber: e.target.value }))}
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   />
// //                 </div>

// //                 <div className="form-group">
// //                   <label htmlFor="orgEmail">Official Email ID *</label>
// //                   <input
// //                     type="email"
// //                     id="orgEmail"
// //                     className={`form-control${errors.orgEmail ? ' has-error' : ''}`}
// //                     value={data.orgEmail}
// //                     onChange={(e) => setData((p) => ({ ...p, orgEmail: e.target.value }))}
// //                     required
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   />
// //                   <div className="error-message" style={{ display: errors.orgEmail ? 'block' : 'none' }}>
// //                     {errors.orgEmail ?? 'Valid email is required'}
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="form-row">
// //                 <div className="form-group">
// //                   <label htmlFor="orgWebsite">Website</label>
// //                   <input
// //                     type="url"
// //                     id="orgWebsite"
// //                     className="form-control"
// //                     placeholder="https://"
// //                     value={data.orgWebsite}
// //                     onChange={(e) => setData((p) => ({ ...p, orgWebsite: e.target.value }))}
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   />
// //                 </div>

// //                 <div className="form-group">
// //                   <label htmlFor="orgContact">Contact No. *</label>
// //                   <input
// //                     type="tel"
// //                     id="orgContact"
// //                     className={`form-control${errors.orgContact ? ' has-error' : ''}`}
// //                     value={data.orgContact}
// //                     onChange={(e) => setData((p) => ({ ...p, orgContact: e.target.value }))}
// //                     required
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   />
// //                   <div className="error-message" style={{ display: errors.orgContact ? 'block' : 'none' }}>
// //                     {errors.orgContact ?? 'Contact number is required'}
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="form-row">
// //                 <div className="form-group">
// //                   <label htmlFor="orgAltContact">Alternate Contact No.</label>
// //                   <input
// //                     type="tel"
// //                     id="orgAltContact"
// //                     className="form-control"
// //                     value={data.orgAltContact}
// //                     onChange={(e) => setData((p) => ({ ...p, orgAltContact: e.target.value }))}
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   />
// //                 </div>
// //               </div>

// //               <div className="form-navigation">
// //                 <div></div>
// //                 <button type="button" className="btn btn-next" onClick={() => handleNext(2)}>
// //                   Next <i className="fas fa-arrow-right"></i>
// //                 </button>
// //               </div>
// //             </div>

// //             <div className={`form-step${currentStep === 2 ? ' active' : ''}`} id="step2">
// //               <h2 className="form-title">B. Authorized Signatory Details</h2>

// //               <div className="note-box">
// //                 <i className="fas fa-info-circle"></i> Please provide details of the authorized signatory for your
// //                 organization.
// //               </div>

// //               <div className="form-row">
// //                 <div className="form-group">
// //                   <label htmlFor="authName">Full Name *</label>
// //                   <input
// //                     type="text"
// //                     id="authName"
// //                     className={`form-control${errors.authName ? ' has-error' : ''}`}
// //                     value={data.authName}
// //                     onChange={(e) => setData((p) => ({ ...p, authName: e.target.value }))}
// //                     required
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   />
// //                   <div className="error-message" style={{ display: errors.authName ? 'block' : 'none' }}>
// //                     {errors.authName ?? 'Authorized person name is required'}
// //                   </div>
// //                 </div>

// //                 <div className="form-group">
// //                   <label htmlFor="authPAN">PAN *</label>
// //                   <input
// //                     type="text"
// //                     id="authPAN"
// //                     className={`form-control${errors.authPAN ? ' has-error' : ''}`}
// //                     value={data.authPAN}
// //                     onChange={(e) => setData((p) => ({ ...p, authPAN: e.target.value }))}
// //                     required
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   />
// //                   <div className="error-message" style={{ display: errors.authPAN ? 'block' : 'none' }}>
// //                     {errors.authPAN ?? 'PAN is required'}
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="form-row">
// //                 <div className="form-group">
// //                   <label htmlFor="authDesignation">Designation *</label>
// //                   <input
// //                     type="text"
// //                     id="authDesignation"
// //                     className={`form-control${errors.authDesignation ? ' has-error' : ''}`}
// //                     value={data.authDesignation}
// //                     onChange={(e) => setData((p) => ({ ...p, authDesignation: e.target.value }))}
// //                     required
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   />
// //                   <div className="error-message" style={{ display: errors.authDesignation ? 'block' : 'none' }}>
// //                     {errors.authDesignation ?? 'Designation is required'}
// //                   </div>
// //                 </div>

// //                 <div className="form-group">
// //                   <label htmlFor="authDOB">Date of Birth *</label>
// //                   <input
// //                     type="date"
// //                     id="authDOB"
// //                     className={`form-control${errors.authDOB ? ' has-error' : ''}`}
// //                     value={data.authDOB}
// //                     onChange={(e) => setData((p) => ({ ...p, authDOB: e.target.value }))}
// //                     required
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   />
// //                   <div className="error-message" style={{ display: errors.authDOB ? 'block' : 'none' }}>
// //                     {errors.authDOB ?? 'Date of birth is required'}
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="form-row">
// //                 <div className="form-group">
// //                   <label htmlFor="authMobile">Mobile No. *</label>
// //                   <input
// //                     type="tel"
// //                     id="authMobile"
// //                     className={`form-control${errors.authMobile ? ' has-error' : ''}`}
// //                     value={data.authMobile}
// //                     onChange={(e) => setData((p) => ({ ...p, authMobile: e.target.value }))}
// //                     required
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   />
// //                   <div className="error-message" style={{ display: errors.authMobile ? 'block' : 'none' }}>
// //                     {errors.authMobile ?? 'Mobile number is required'}
// //                   </div>
// //                 </div>

// //                 <div className="form-group">
// //                   <label htmlFor="authEmail">Email ID *</label>
// //                   <input
// //                     type="email"
// //                     id="authEmail"
// //                     className={`form-control${errors.authEmail ? ' has-error' : ''}`}
// //                     value={data.authEmail}
// //                     onChange={(e) => setData((p) => ({ ...p, authEmail: e.target.value }))}
// //                     required
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   />
// //                   <div className="error-message" style={{ display: errors.authEmail ? 'block' : 'none' }}>
// //                     {errors.authEmail ?? 'Valid email is required'}
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="form-row">
// //                 <div className="form-group">
// //                   <label htmlFor="authNationality">Nationality *</label>
// //                   <input
// //                     type="text"
// //                     id="authNationality"
// //                     className={`form-control${errors.authNationality ? ' has-error' : ''}`}
// //                     value={data.authNationality}
// //                     onChange={(e) => setData((p) => ({ ...p, authNationality: e.target.value }))}
// //                     required
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   />
// //                   <div className="error-message" style={{ display: errors.authNationality ? 'block' : 'none' }}>
// //                     {errors.authNationality ?? 'Nationality is required'}
// //                   </div>
// //                 </div>

// //                 <div className="form-group">
// //                   <label htmlFor="correspondenceAddress">Correspondence Address *</label>
// //                   <textarea
// //                     id="correspondenceAddress"
// //                     className={`form-control${errors.correspondenceAddress ? ' has-error' : ''}`}
// //                     rows={3}
// //                     value={data.correspondenceAddress}
// //                     onChange={(e) => setData((p) => ({ ...p, correspondenceAddress: e.target.value }))}
// //                     required
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   ></textarea>
// //                   <div className="error-message" style={{ display: errors.correspondenceAddress ? 'block' : 'none' }}>
// //                     {errors.correspondenceAddress ?? 'Correspondence address is required'}
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="form-row">
// //                 <div className="form-group">
// //                   <label>If not Owner/Director/Partner:</label>
// //                   <div className="checkbox-group">
// //                     <input
// //                       type="checkbox"
// //                       id="authLetter"
// //                       checked={data.authLetter}
// //                       onChange={(e) => setData((p) => ({ ...p, authLetter: e.target.checked }))}
// //                     />
// //                     <label htmlFor="authLetter">Authorization Letter Attached</label>
// //                   </div>
// //                   <div className="checkbox-group">
// //                     <input
// //                       type="checkbox"
// //                       id="idProof"
// //                       checked={data.idProof}
// //                       onChange={(e) => setData((p) => ({ ...p, idProof: e.target.checked }))}
// //                     />
// //                     <label htmlFor="idProof">ID Proof Attached</label>
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="form-row">
// //                 <div className="form-group">
// //                   <label>PAN Card (Front &amp; Back) *</label>
// //                   <input
// //                     type="file"
// //                     className={`form-control${errors.authPanFront || errors.authPanBack ? ' has-error' : ''}`}
// //                     accept="image/*"
// //                     onChange={(e) =>
// //                       setData((p) => ({
// //                         ...p,
// //                         authPanFront: e.target.files?.[0] ?? null,
// //                       }))
// //                     }
// //                   />
// //                   <div className="error-message" style={{ display: errors.authPanFront ? 'block' : 'none' }}>
// //                     {errors.authPanFront ?? 'PAN card front image is required'}
// //                   </div>
// //                   <input
// //                     type="file"
// //                     className={`form-control${errors.authPanBack ? ' has-error' : ''}`}
// //                     accept="image/*"
// //                     style={{ marginTop: 10 }}
// //                     onChange={(e) =>
// //                       setData((p) => ({
// //                         ...p,
// //                         authPanBack: e.target.files?.[0] ?? null,
// //                       }))
// //                     }
// //                   />
// //                   <div className="error-message" style={{ display: errors.authPanBack ? 'block' : 'none' }}>
// //                     {errors.authPanBack ?? 'PAN card back image is required'}
// //                   </div>
// //                 </div>

// //                 <div className="form-group">
// //                   <label>Aadhaar Card (Front &amp; Back) *</label>
// //                   <input
// //                     type="file"
// //                     className={`form-control${errors.authAadhaarFront || errors.authAadhaarBack ? ' has-error' : ''}`}
// //                     accept="image/*"
// //                     onChange={(e) =>
// //                       setData((p) => ({
// //                         ...p,
// //                         authAadhaarFront: e.target.files?.[0] ?? null,
// //                       }))
// //                     }
// //                   />
// //                   <div className="error-message" style={{ display: errors.authAadhaarFront ? 'block' : 'none' }}>
// //                     {errors.authAadhaarFront ?? 'Aadhaar card front image is required'}
// //                   </div>
// //                   <input
// //                     type="file"
// //                     className={`form-control${errors.authAadhaarBack ? ' has-error' : ''}`}
// //                     accept="image/*"
// //                     style={{ marginTop: 10 }}
// //                     onChange={(e) =>
// //                       setData((p) => ({
// //                         ...p,
// //                         authAadhaarBack: e.target.files?.[0] ?? null,
// //                       }))
// //                     }
// //                   />
// //                   <div className="error-message" style={{ display: errors.authAadhaarBack ? 'block' : 'none' }}>
// //                     {errors.authAadhaarBack ?? 'Aadhaar card back image is required'}
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="form-navigation">
// //                 <button type="button" className="btn btn-prev" onClick={() => navigateToStep(1)}>
// //                   <i className="fas fa-arrow-left"></i> Previous
// //                 </button>
// //                 <button type="button" className="btn btn-next" onClick={() => handleNext(3)}>
// //                   Next <i className="fas fa-arrow-right"></i>
// //                 </button>
// //               </div>
// //             </div>

// //             <div className={`form-step${currentStep === 3 ? ' active' : ''}`} id="step3">
// //               <h2 className="form-title">C. Service Details</h2>

// //               <div className="note-box">
// //                 <i className="fas fa-info-circle"></i> Tick the services opted (multiple selections allowed). Commercial
// //                 terms (pricing, validity, scope and timelines) shall be as per the final proposal / email / invoice
// //                 shared with the Client.
// //               </div>

// //               <h3 className="form-subtitle">Select Services Required:</h3>

// //               <div className="services-grid">
// //                 {(
// //                   [
// //                     { value: 'bulk-sms', label: 'Bulk SMS', dataService: 'sms' },
// //                     { value: 'bulk-whatsapp', label: 'Bulk WhatsApp', dataService: 'whatsapp' },
// //                     { value: 'rcs-sms', label: 'RCS SMS', dataService: 'rcs' },
// //                     { value: 'ivr-voice', label: 'IVR Voice Calls', dataService: 'ivr' },
// //                     { value: 'social-media', label: 'Social Media', dataService: 'social' },
// //                     { value: 'website-design', label: 'Website Design / Development', dataService: 'website' },
// //                     { value: 'digital-marketing', label: 'Digital Marketing (Meta/Google Ads)', dataService: 'digital' },
// //                     { value: 'graphic-design', label: 'Graphic Design', dataService: 'graphic' },
// //                     { value: 'paper-insert', label: 'Paper Insert / Distribution', dataService: 'paper' },
// //                     { value: 'seo-gmb', label: 'SEO / GMB', dataService: 'seo' },
// //                   ] as const
// //                 ).map((s) => {
// //                   const checked = data.services.includes(s.value)
// //                   return (
// //                     <div
// //                       key={s.value}
// //                       className={`service-option${checked ? ' selected' : ''}`}
// //                       data-service={s.dataService}
// //                       onClick={(e) => {
// //                         const target = e.target as HTMLElement
// //                         if (target instanceof HTMLInputElement && target.type === 'checkbox') return
// //                         toggleService(s.value)
// //                       }}
// //                     >
// //                       <label>
// //                         <input
// //                           type="checkbox"
// //                           name="service"
// //                           value={s.value}
// //                           checked={checked}
// //                           onChange={() => toggleService(s.value)}
// //                         />{' '}
// //                         {s.label}
// //                       </label>
// //                     </div>
// //                   )
// //                 })}
// //               </div>

// //               <div
// //                 className="error-message"
// //                 id="serviceError"
// //                 style={{ textAlign: 'center', marginTop: 10, display: errors.serviceError ? 'block' : 'none' }}
// //               >
// //                 {errors.serviceError ?? 'Please select at least one service'}
// //               </div>

// //               <div className="form-navigation">
// //                 <button type="button" className="btn btn-prev" onClick={() => navigateToStep(2)}>
// //                   <i className="fas fa-arrow-left"></i> Previous
// //                 </button>
// //                 <button type="button" className="btn btn-next" onClick={() => handleNext(4)}>
// //                   Next <i className="fas fa-arrow-right"></i>
// //                 </button>
// //               </div>
// //             </div>

// //             <div className={`form-step${currentStep === 4 ? ' active' : ''}`} id="step4">
// //               <h2 className="form-title">D. Digital Marketing CAF (Meta / Google / SMM / SEO)</h2>

// //               <div className="note-box">
// //                 <i className="fas fa-info-circle"></i> This section applies to performance marketing and organic
// //                 marketing services (Meta Ads, Google Ads, Social Media Management and SEO).
// //               </div>

// //               <h3 className="form-subtitle">1) Client Requirements (Mandatory)</h3>

// //               <div className="requirements-list">
// //                 <li>Business details and approved brand assets (logo, colors, brand guidelines)</li>
// //                 <li>Website / landing page URL and access for tracking setup (Pixel/GA4/GTM), if applicable</li>
// //                 <li>Meta Business Manager and Ad Account access (Partner/Employee access)</li>
// //                 <li>
// //                   Google Ads account access, GA4/GSC access (if available) and Google Business Profile access (for
// //                   Local/Maps)
// //                 </li>
// //                 <li>Verified domain/email and phone number for lead routing (Calls/WhatsApp/CRM)</li>
// //                 <li>
// //                   Service/product details, offer, location targeting, audience restrictions and negative list (if
// //                   required)
// //                 </li>
// //                 <li>Compliance approvals for creatives and copy (claims, pricing, disclaimers, RERA where applicable)</li>
// //               </div>

// //               <div className="checkbox-group">
// //                 <input
// //                   type="checkbox"
// //                   id="digitalRequirements"
// //                   checked={data.digitalRequirements}
// //                   onChange={(e) => setData((p) => ({ ...p, digitalRequirements: e.target.checked }))}
// //                   required
// //                 />
// //                 <label htmlFor="digitalRequirements">
// //                   We confirm that we will provide all the above requirements as needed for the digital marketing
// //                   services.
// //                 </label>
// //                 <div className="error-message" style={{ display: errors.digitalRequirements ? 'block' : 'none' }}>
// //                   {errors.digitalRequirements ?? 'You must confirm the requirements'}
// //                 </div>
// //               </div>

// //               <h3 className="form-subtitle">2) Key Notes (Ads & Results)</h3>

// //               <div className="requirements-list">
// //                 <li>Ad spend/budget is separate and payable by Client unless explicitly included in writing</li>
// //                 <li>
// //                   Platform approvals and results depend on policies, competition, audience behavior and market
// //                   conditions
// //                 </li>
// //                 <li>
// //                   Service Provider does not guarantee a fixed number of leads/sales/ROI or specific ranking positions
// //                 </li>
// //                 <li>Third-party tools (CRM, call tracking, landing pages, automation) if used may have separate costs</li>
// //               </div>

// //               <div className="checkbox-group">
// //                 <input
// //                   type="checkbox"
// //                   id="digitalNotes"
// //                   checked={data.digitalNotes}
// //                   onChange={(e) => setData((p) => ({ ...p, digitalNotes: e.target.checked }))}
// //                   required
// //                 />
// //                 <label htmlFor="digitalNotes">
// //                   We acknowledge and accept the key notes regarding ad spend, results and third-party tools.
// //                 </label>
// //                 <div className="error-message" style={{ display: errors.digitalNotes ? 'block' : 'none' }}>
// //                   {errors.digitalNotes ?? 'You must acknowledge the key notes'}
// //                 </div>
// //               </div>

// //               <div className="form-navigation">
// //                 <button type="button" className="btn btn-prev" onClick={() => navigateToStep(3)}>
// //                   <i className="fas fa-arrow-left"></i> Previous
// //                 </button>
// //                 <button type="button" className="btn btn-next" onClick={() => handleNext(5)}>
// //                   Next <i className="fas fa-arrow-right"></i>
// //                 </button>
// //               </div>
// //             </div>

// //             <div className={`form-step${currentStep === 5 ? ' active' : ''}`} id="step5">
// //               <h2 className="form-title">E. Bulk SMS / WhatsApp / IVR / RCS CAF (DLT, Templates, Opt-in & Compliance)</h2>

// //               <div className="note-box">
// //                 <i className="fas fa-info-circle"></i> This section applies to communication services. Requirements are
// //                 stricter due to telecom and platform regulations.
// //               </div>

// //               <h3 className="form-subtitle">1) SMS (DLT) Requirements</h3>

// //               <div className="requirements-list">
// //                 <li>DLT entity registration under the Client's legal entity (as per telecom norms)</li>
// //                 <li>Approved Sender IDs/Headers and message templates registered on DLT before activation</li>
// //                 <li>Client to provide required documents for DLT registration and verification (as applicable)</li>
// //                 <li>Client shall ensure SMS is sent only to consented recipients and as per TRAI/DoT guidelines</li>
// //               </div>

// //               <h3 className="form-subtitle">2) WhatsApp Business (Official API) Requirements</h3>

// //               <div className="requirements-list">
// //                 <li>Meta Business Manager access and business verification documents (if required by Meta)</li>
// //                 <li>Display name and phone number onboarding; WABA setup as per Meta policies</li>
// //                 <li>Template messages require pre-approval; templates must be compliant and non-misleading</li>
// //                 <li>Strict opt-in: Client must maintain proof of user opt-in/consent and share it on request</li>
// //                 <li>Opt-out mechanism: Client must honor STOP/UNSUBSCRIBE requests and update lists accordingly</li>
// //                 <li>Conversation-based billing applies as per WhatsApp pricing policies (charged by Meta/partner)</li>
// //               </div>

// //               <h3 className="form-subtitle">3) IVR / Voice Calls Requirements</h3>

// //               <div className="requirements-list">
// //                 <li>Calling database must be lawful and consent-based; unsolicited calls are prohibited</li>
// //                 <li>Client must follow DND/scrubbing and calling time restrictions as per applicable rules</li>
// //                 <li>Voice script/content must be approved by Client and must be compliant and non-deceptive</li>
// //                 <li>Delivery depends on operator/network; call connect and pickup rates are not guaranteed</li>
// //               </div>

// //               <h3 className="form-subtitle">4) RCS Messaging Requirements</h3>

// //               <div className="requirements-list">
// //                 <li>Brand/agent setup and verification is mandatory (as per RCS platform requirements)</li>
// //                 <li>
// //                   Cards, carousels, buttons and rich templates are subject to platform approval and device/network
// //                   availability
// //                 </li>
// //                 <li>Client must ensure content compliance and consent-based messaging</li>
// //                 <li>Fallback to SMS may occur where RCS is not supported; billing applies accordingly</li>
// //               </div>

// //               <h3 className="form-subtitle">5) Opt-in / Consent Undertaking</h3>

// //               <div className="requirements-list">
// //                 <li>Client confirms that recipient data is collected lawfully and with explicit consent (opt-in)</li>
// //                 <li>Client shall maintain verifiable consent records (date/time/source) and share proof when required</li>
// //                 <li>Client shall immediately remove recipients who opt-out and will not re-add without fresh consent</li>
// //                 <li>Service Provider may suspend services if consent is doubtful or complaints/regulatory notices arise</li>
// //               </div>

// //               <div className="checkbox-group">
// //                 <input
// //                   type="checkbox"
// //                   id="communicationCompliance"
// //                   checked={data.communicationCompliance}
// //                   onChange={(e) => setData((p) => ({ ...p, communicationCompliance: e.target.checked }))}
// //                   required
// //                 />
// //                 <label htmlFor="communicationCompliance">
// //                   We confirm that we will comply with all the above requirements for communication services.
// //                 </label>
// //                 <div className="error-message" style={{ display: errors.communicationCompliance ? 'block' : 'none' }}>
// //                   {errors.communicationCompliance ?? 'You must confirm compliance with communication requirements'}
// //                 </div>
// //               </div>

// //               <div className="form-navigation">
// //                 <button type="button" className="btn btn-prev" onClick={() => navigateToStep(4)}>
// //                   <i className="fas fa-arrow-left"></i> Previous
// //                 </button>
// //                 <button type="button" className="btn btn-next" onClick={() => handleNext(6)}>
// //                   Next <i className="fas fa-arrow-right"></i>
// //                 </button>
// //               </div>
// //             </div>

// //             <div className={`form-step${currentStep === 6 ? ' active' : ''}`} id="step6">
// //               <h2 className="form-title">Terms & Conditions</h2>

// //               <div className="terms-container">
// //                 <div className="terms-section">
// //                   <h4>1. Scope of Services</h4>
// //                   <p>
// //                     Services will be provided as per the mutually agreed scope in the proposal/email/invoice, including
// //                     deliverables, timelines, and reporting format. Any change in scope will be treated as additional work
// //                     and may require revised commercials and timelines.
// //                   </p>
// //                 </div>

// //                 <div className="terms-section">
// //                   <h4>2. Payments, Credits & Taxes</h4>
// //                   <p>
// //                     Unless otherwise agreed in writing, services are on prepaid or advance payment basis. Payments once
// //                     received are non-refundable after service initiation, approvals, or account setup. Any prepaid
// //                     credits (SMS/WhatsApp/Voice/RCS) are valid for the agreed validity period and expire thereafter;
// //                     unused credits are non-refundable.
// //                   </p>
// //                 </div>

// //                 <div className="terms-section">
// //                   <h4>3. Client Responsibilities</h4>
// //                   <p>
// //                     Client shall provide accurate business details, documents, logos/brand assets, and timely approvals
// //                     required for setup and execution. Delays in approvals or non-availability of required inputs may
// //                     impact delivery timelines and outcomes.
// //                   </p>
// //                 </div>

// //                 <div className="terms-section">
// //                   <h4>4. Regulatory & Platform Compliance</h4>
// //                   <p>
// //                     Client is solely responsible for ensuring that all content and communication sent through the
// //                     services complies with applicable laws and regulations, including TRAI/DoT guidelines and platform
// //                     policies (Meta/Google/WhatsApp).
// //                   </p>
// //                 </div>

// //                 <div className="terms-section">
// //                   <h4>5. Delivery, Reporting & Third-Party Dependencies</h4>
// //                   <p>
// //                     Delivery of SMS/Voice/RCS/WhatsApp depends on telecom operators, network availability, and
// //                     third-party platform constraints; delays/outages beyond Service Provider control are not the Service
// //                     Provider's liability.
// //                   </p>
// //                 </div>

// //                 <div className="terms-section">
// //                   <h4>6. Performance Disclaimer (Marketing & Ads)</h4>
// //                   <p>
// //                     Service Provider does not guarantee a specific number of leads, sales, revenue, ROI, or ranking
// //                     outcomes. Results depend on market conditions, audience behavior, offer attractiveness, landing page
// //                     quality, and platform algorithm/policy changes.
// //                   </p>
// //                 </div>

// //                 <div className="terms-section">
// //                   <h4>7. Account Security & Confidentiality</h4>
// //                   <p>
// //                     Client is responsible for securing login credentials, API keys, and access tokens; Service Provider
// //                     is not liable for unauthorized use due to compromised credentials. Both parties shall maintain
// //                     confidentiality of proprietary or sensitive information shared during the engagement.
// //                   </p>
// //                 </div>

// //                 <div className="terms-section">
// //                   <h4>8. Suspension, Termination & Refund Policy</h4>
// //                   <p>
// //                     Either party may terminate this arrangement by giving 15 days written notice unless otherwise agreed
// //                     in writing. No refund shall be provided for unused prepaid credits or partially delivered services
// //                     after initiation.
// //                   </p>
// //                 </div>

// //                 <div className="terms-section">
// //                   <h4>9. Ownership & Data</h4>
// //                   <p>
// //                     Client retains ownership of brand assets, content, and recipient data provided by the Client.
// //                     Service Provider may retain system logs and billing records for compliance, audit, and dispute
// //                     resolution purposes.
// //                   </p>
// //                 </div>

// //                 <div className="terms-section">
// //                   <h4>10. Governing Law & Jurisdiction</h4>
// //                   <p>
// //                     This arrangement shall be governed by the laws of India. Any dispute shall be subject to the
// //                     exclusive jurisdiction of courts located in Mumbai, Maharashtra.
// //                   </p>
// //                 </div>
// //               </div>

// //               <div className="checkbox-group">
// //                 <input
// //                   type="checkbox"
// //                   id="termsAgreement"
// //                   checked={data.termsAgreement}
// //                   onChange={(e) => setData((p) => ({ ...p, termsAgreement: e.target.checked }))}
// //                   required
// //                 />
// //                 <label htmlFor="termsAgreement">
// //                   I have read, understood, and agree to be bound by all the Terms and Conditions stated above.
// //                 </label>
// //                 <div className="error-message" style={{ display: errors.termsAgreement ? 'block' : 'none' }}>
// //                   {errors.termsAgreement ?? 'You must accept the terms and conditions'}
// //                 </div>
// //               </div>

// //               <div className="form-navigation">
// //                 <button type="button" className="btn btn-prev" onClick={() => navigateToStep(5)}>
// //                   <i className="fas fa-arrow-left"></i> Previous
// //                 </button>
// //                 <button type="button" className="btn btn-next" onClick={() => handleNext(7)}>
// //                   Next <i className="fas fa-arrow-right"></i>
// //                 </button>
// //               </div>
// //             </div>

// //             <div className={`form-step${currentStep === 7 ? ' active' : ''}`} id="step7">
// //               <h2 className="form-title">Customer Undertaking</h2>

// //               <div className="note-box">
// //                 <i className="fas fa-info-circle"></i> By signing below, the Client confirms that the information
// //                 provided in this CAF is true and accurate, and accepts all financial and legal responsibilities arising
// //                 from the services.
// //               </div>

// //               <div className="signature-container">
// //                 <div className="signature-box">
// //                   <p>
// //                     <strong>For the Client (Applicant)</strong>
// //                   </p>
// //                   <div className="signature-line" id="applicantSignatureLine">
// //                     Signature (upload image below)
// //                   </div>
// //                   <p style={{ textAlign: 'center', marginTop: 5 }}>Signature</p>
// //                   <input
// //                     type="text"
// //                     className={`form-control${errors.applicantName ? ' has-error' : ''}`}
// //                     id="applicantName"
// //                     placeholder="Enter Applicant Name"
// //                     value={data.applicantName}
// //                     onChange={(e) => setData((p) => ({ ...p, applicantName: e.target.value }))}
// //                     required
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   />
// //                   <div className="error-message" style={{ display: errors.applicantName ? 'block' : 'none' }}>
// //                     {errors.applicantName ?? 'Applicant name is required'}
// //                   </div>

// //                   <input
// //                     type="date"
// //                     className={`form-control${errors.applicantDate ? ' has-error' : ''}`}
// //                     id="applicantDate"
// //                     style={{ marginTop: 15 }}
// //                     value={data.applicantDate}
// //                     onChange={(e) => setData((p) => ({ ...p, applicantDate: e.target.value }))}
// //                     required
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   />
// //                   <div className="error-message" style={{ display: errors.applicantDate ? 'block' : 'none' }}>
// //                     {errors.applicantDate ?? 'Date is required'}
// //                   </div>

// //                   <input
// //                     type="file"
// //                     className={`form-control${errors.applicantSignatureFile ? ' has-error' : ''}`}
// //                     accept="image/*"
// //                     style={{ marginTop: 15 }}
// //                     onChange={(e) =>
// //                       setData((p) => ({
// //                         ...p,
// //                         applicantSignatureFile: e.target.files?.[0] ?? null,
// //                       }))
// //                     }
// //                   />
// //                   <div
// //                     className="error-message"
// //                     style={{ display: errors.applicantSignatureFile ? 'block' : 'none' }}
// //                   >
// //                     {errors.applicantSignatureFile ?? 'Applicant signature image is required'}
// //                   </div>
// //                 </div>

// //                 <div className="signature-box">
// //                   <p>
// //                     <strong>For Click Connect Media Pvt. Ltd.</strong>
// //                   </p>
// //                   <div className="signature-line" id="companySignatureLine">
// //                     Signature (upload image below)
// //                   </div>
// //                   <p style={{ textAlign: 'center', marginTop: 5 }}>Authorized Signatory</p>
// //                   <input
// //                     type="text"
// //                     className="form-control"
// //                     id="companySignatory"
// //                     placeholder="Enter Authorized Signatory Name"
// //                     value={data.companySignatory}
// //                     onChange={(e) => setData((p) => ({ ...p, companySignatory: e.target.value }))}
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   />

// //                   <input
// //                     type="date"
// //                     className="form-control"
// //                     id="companyDate"
// //                     style={{ marginTop: 15 }}
// //                     value={data.companyDate}
// //                     onChange={(e) => setData((p) => ({ ...p, companyDate: e.target.value }))}
// //                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
// //                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
// //                   />

// //                   <input
// //                     type="file"
// //                     className={`form-control${errors.companySignatureFile ? ' has-error' : ''}`}
// //                     accept="image/*"
// //                     style={{ marginTop: 15 }}
// //                     onChange={(e) =>
// //                       setData((p) => ({
// //                         ...p,
// //                         companySignatureFile: e.target.files?.[0] ?? null,
// //                       }))
// //                     }
// //                   />
// //                   <div
// //                     className="error-message"
// //                     style={{ display: errors.companySignatureFile ? 'block' : 'none' }}
// //                   >
// //                     {errors.companySignatureFile ?? 'Company authorized signatory signature image is required'}
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="note-box" style={{ marginTop: 30 }}>
// //                 <i className="fas fa-exclamation-triangle"></i> Company Stamp: To be affixed by Click Connect Media upon
// //                 processing
// //               </div>

// //               <div className="form-navigation">
// //                 <button type="button" className="btn btn-prev" onClick={() => navigateToStep(6)}>
// //                   <i className="fas fa-arrow-left"></i> Previous
// //                 </button>
// //                 <button type="submit" className="btn btn-submit" style={{ display: 'block' }}>
// //                   Submit Application <i className="fas fa-paper-plane"></i>
// //                 </button>
// //               </div>
// //             </div>
// //           </form>
// //         ) : (
// //           <div className="success-message" id="successMessage" style={{ display: 'block' }}>
// //             <div className="success-icon">
// //               <i className="fas fa-check-circle"></i>
// //             </div>
// //             <h2>Application Submitted Successfully!</h2>
// //             <p>Thank you for submitting your Customer Application Form to Click Connect Media Pvt. Ltd.</p>
// //             <p>Our team will review your application and contact you within 2 business days.</p>
// //             <p style={{ marginTop: 30 }}>
// //               <button
// //                 type="button"
// //                 className="btn"
// //                 id="newApplication"
// //                 style={{ background: 'linear-gradient(to right, #2c3e50, #3498db)', color: 'white' }}
// //                 onClick={resetAll}
// //               >
// //                 <i className="fas fa-plus"></i> Start New Application
// //               </button>
// //             </p>
// //             <p style={{ marginTop: 10 }}>
// //               <button
// //                 type="button"
// //                 className="btn"
// //                 style={{ background: 'linear-gradient(to right, #27ae60, #2ecc71)', color: 'white' }}
// //                 onClick={handleDownload}
// //               >
// //                 <i className="fas fa-download"></i> Download Application Details
// //               </button>
// //             </p>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   )
// // }

// import React, { useEffect, useMemo, useState } from 'react'
// import './Home.css'
// import { useNavigate } from "react-router-dom";
// // ✅ use your existing axios instance from services/api.js
// import {api} from '../services/api'

// type StepNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7

// type FormData = {
//   orgName: string
//   orgPAN: string
//   orgAddress: string
//   incorpNo: string
//   incorpDate: string
//   businessNature: string
//   gstNumber: string
//   billingAddress: string
//   tanNumber: string
//   orgEmail: string
//   orgWebsite: string
//   orgContact: string
//   orgAltContact: string

//   authName: string
//   authPAN: string
//   authDesignation: string
//   authDOB: string
//   authMobile: string
//   authEmail: string
//   authNationality: string
//   correspondenceAddress: string
//   authLetter: boolean
//   idProof: boolean
//   authPanFront: File | null
//   authPanBack: File | null
//   authAadhaarFront: File | null
//   authAadhaarBack: File | null

//   services: string[]

//   digitalRequirements: boolean
//   digitalNotes: boolean

//   communicationCompliance: boolean

//   termsAgreement: boolean

//   applicantName: string
//   applicantDate: string
//   applicantSignatureFile: File | null
//   companySignatory: string
//   companyDate: string
//   companySignatureFile: File | null
// }

// type Errors = Partial<Record<keyof FormData | 'serviceError', string>>

// const TOTAL_STEPS = 7

// function todayISODate() {
//   return new Date().toISOString().split('T')[0] ?? ''
// }

// function isValidEmail(email: string) {
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
//   return emailRegex.test(email)
// }

// function bumpGroup(el: HTMLElement | null, bump: boolean) {
//   if (!el) return
//   el.style.transform = bump ? 'translateY(-5px)' : 'translateY(0)'
//   el.style.transition = 'transform 0.3s ease'
// }

// export default function Home() {
//   const initialData = useMemo<FormData>(() => {
//     const today = todayISODate()
//     return {
//       orgName: '',
//       orgPAN: '',
//       orgAddress: '',
//       incorpNo: '',
//       incorpDate: '',
//       businessNature: '',
//       gstNumber: '',
//       billingAddress: '',
//       tanNumber: '',
//       orgEmail: '',
//       orgWebsite: '',
//       orgContact: '',
//       orgAltContact: '',

//       authName: '',
//       authPAN: '',
//       authDesignation: '',
//       authDOB: '',
//       authMobile: '',
//       authEmail: '',
//       authNationality: '',
//       correspondenceAddress: '',
//       authLetter: false,
//       idProof: false,
//       authPanFront: null,
//       authPanBack: null,
//       authAadhaarFront: null,
//       authAadhaarBack: null,

//       services: [],

//       digitalRequirements: false,
//       digitalNotes: false,

//       communicationCompliance: false,

//       termsAgreement: false,

//       applicantName: '',
//       applicantDate: today,
//       applicantSignatureFile: null,
//       companySignatory: '',
//       companyDate: today,
//       companySignatureFile: null,
//     }
//   }, [])

//   const [currentStep, setCurrentStep] = useState<StepNumber>(1)
//   const [data, setData] = useState<FormData>(initialData)
//   const [errors, setErrors] = useState<Errors>({})
//   const [submitted, setSubmitted] = useState(false)

//   // ✅ Admin signature auto-load (Click Connect Media Pvt. Ltd.)
//   const [adminSignatureUrl, setAdminSignatureUrl] = useState<string>('')
//   const [adminSigLoading, setAdminSigLoading] = useState(false)
//   const navigate = useNavigate();
//   const progressPercentage = ((currentStep - 1) / (TOTAL_STEPS - 1)) * 100

//   // ✅ Make media url absolute if backend returns /media/...
//   function absolutize(url: string) {
//     if (!url) return ''
//     if (url.startsWith('http://') || url.startsWith('https://')) return url

//     const base =
//       (api as any)?.defaults?.baseURL ||
//       import.meta.env.VITE_API_BASE ||
//       'https://api.customeronboarding.clickconnectmedia.cloud'

//     return `${String(base).replace(/\/$/, '')}${url.startsWith('/') ? '' : '/'}${url}`
//   }

//   // ✅ Load admin signature (try multiple endpoints safely)
//   useEffect(() => {
//     let mounted = true

//     async function loadAdminSignature() {
//       setAdminSigLoading(true)
//       try {
//         const endpoints = ['/api/company-signature/', '/api/admin-signature/', '/api/settings/company-signature/']

//         let found = ''
//         for (const ep of endpoints) {
//           try {
//             const res = await api.get(ep)
//             const raw =
//               res?.data?.signature_url ||
//               res?.data?.signature ||
//               res?.data?.company_signature_url ||
//               res?.data?.signature_image_url ||
//               res?.data?.url ||
//               ''

//             if (raw) {
//               found = String(raw)
//               break
//             }
//           } catch {
//             // try next
//           }
//         }

//         const finalUrl = absolutize(found)
//         if (mounted) setAdminSignatureUrl(finalUrl || '')
//       } finally {
//         if (mounted) setAdminSigLoading(false)
//       }
//     }

//     loadAdminSignature()
//     return () => {
//       mounted = false
//     }
//   }, [])

//   function validateStep(step: StepNumber) {
//     const nextErrors: Errors = {}

//     switch (step) {
//       case 1: {
//         if (!data.orgName.trim()) nextErrors.orgName = 'Organization name is required'
//         if (!data.orgPAN.trim()) nextErrors.orgPAN = 'PAN is required'
//         if (!data.orgAddress.trim()) nextErrors.orgAddress = 'Registered address is required'
//         if (!data.businessNature.trim()) nextErrors.businessNature = 'Nature of business is required'
//         if (!data.billingAddress.trim()) nextErrors.billingAddress = 'Billing address is required'
//         if (!data.orgEmail.trim() || !isValidEmail(data.orgEmail)) nextErrors.orgEmail = 'Valid email is required'
//         if (!data.orgContact.trim()) nextErrors.orgContact = 'Contact number is required'
//         break
//       }
//       case 2: {
//         if (!data.authName.trim()) nextErrors.authName = 'Authorized person name is required'
//         if (!data.authPAN.trim()) nextErrors.authPAN = 'PAN is required'
//         if (!data.authDesignation.trim()) nextErrors.authDesignation = 'Designation is required'
//         if (!data.authDOB) nextErrors.authDOB = 'Date of birth is required'
//         if (!data.authMobile.trim()) nextErrors.authMobile = 'Mobile number is required'
//         if (!data.authEmail.trim() || !isValidEmail(data.authEmail)) nextErrors.authEmail = 'Valid email is required'
//         if (!data.authNationality.trim()) nextErrors.authNationality = 'Nationality is required'
//         if (!data.correspondenceAddress.trim())
//           nextErrors.correspondenceAddress = 'Correspondence address is required'
//         if (!data.authPanFront) nextErrors.authPanFront = 'PAN card front image is required'
//         if (!data.authPanBack) nextErrors.authPanBack = 'PAN card back image is required'
//         if (!data.authAadhaarFront) nextErrors.authAadhaarFront = 'Aadhaar card front image is required'
//         if (!data.authAadhaarBack) nextErrors.authAadhaarBack = 'Aadhaar card back image is required'
//         break
//       }
//       case 3: {
//         if (data.services.length === 0) nextErrors.serviceError = 'Please select at least one service'
//         break
//       }
//       case 4: {
//         if (!data.digitalRequirements) nextErrors.digitalRequirements = 'You must confirm the requirements'
//         if (!data.digitalNotes) nextErrors.digitalNotes = 'You must acknowledge the key notes'
//         break
//       }
//       case 5: {
//         if (!data.communicationCompliance)
//           nextErrors.communicationCompliance = 'You must confirm compliance with communication requirements'
//         break
//       }
//       case 6: {
//         if (!data.termsAgreement) nextErrors.termsAgreement = 'You must accept the terms and conditions'
//         break
//       }
//       case 7: {
//         if (!data.applicantName.trim()) nextErrors.applicantName = 'Applicant name is required'
//         if (!data.applicantDate) nextErrors.applicantDate = 'Date is required'

//         // ✅ Customer signature mandatory
//         if (!data.applicantSignatureFile) nextErrors.applicantSignatureFile = 'Applicant signature image is required'

//         // ✅ Company signature auto from admin.
//         // If admin signature is NOT available, then make upload mandatory (fallback).
//         if (!adminSignatureUrl && !data.companySignatureFile) {
//           nextErrors.companySignatureFile = 'Company authorized signatory signature image is required'
//         }
//         break
//       }
//     }

//     setErrors(nextErrors)
//     return Object.keys(nextErrors).length === 0
//   }

//   function navigateToStep(step: StepNumber) {
//     setErrors({})
//     setCurrentStep(step)
//   }

//   function handleNext(next: StepNumber) {
//     if (validateStep(currentStep)) navigateToStep(next)
//   }

//   function toggleService(value: string) {
//     setData((prev) => {
//       const exists = prev.services.includes(value)
//       return {
//         ...prev,
//         services: exists ? prev.services.filter((s) => s !== value) : [...prev.services, value],
//       }
//     })
//   }

//   function resetAll() {
//     setSubmitted(false)
//     setCurrentStep(1)
//     setErrors({})
//     setData(initialData)
//   }

//   // ✅ submit using api (services/api.js)
//   async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault()
//     if (!validateStep(currentStep)) return

//     try {
//       const fd = new FormData()

//       // Text fields
//       Object.entries(data).forEach(([k, v]) => {
//         if (v === null || v === undefined) return
//         if (Array.isArray(v)) {
//           if (k === 'services') v.forEach((s) => fd.append('services', s))
//           return
//         }
//         if (v instanceof File) return
//         if (typeof v === 'boolean') fd.append(k, v ? 'true' : 'false')
//         else fd.append(k, String(v))
//       })

//       // Files
//       if (data.authPanFront) fd.append('authPanFront', data.authPanFront)
//       if (data.authPanBack) fd.append('authPanBack', data.authPanBack)
//       if (data.authAadhaarFront) fd.append('authAadhaarFront', data.authAadhaarFront)
//       if (data.authAadhaarBack) fd.append('authAadhaarBack', data.authAadhaarBack)
//       if (data.applicantSignatureFile) fd.append('applicantSignatureFile', data.applicantSignatureFile)

//       // ✅ company signature:
//       // If adminSignatureUrl exists -> backend should use admin signature (no need file)
//       // If adminSignatureUrl not exists -> send uploaded file (fallback)
//       if (!adminSignatureUrl && data.companySignatureFile) {
//         fd.append('companySignatureFile', data.companySignatureFile)
//       }

//       // optional flag for backend
//       //fd.append('use_admin_signature', adminSignatureUrl ? 'true' : 'false')

//       // const res = await api.post('/api/applications/', fd, {
//       //   headers: { 'Content-Type': 'multipart/form-data' },
//       // })

//       //const out = res?.data
//       setSubmitted(true)

//       // // Auto open PDF after submit
//       // if (out?.pdf_url) {
//       //   window.open(absolutize(String(out.pdf_url)), '_blank')
//       // }
//     } catch (err: any) {
//       const backendErr = err?.response?.data
//       alert('Submit failed: ' + (backendErr ? JSON.stringify(backendErr) : err?.message || 'Unknown error'))
//     }
//   }

//   // function handleDownload() {
//   //   const exportData = {
//   //     ...data,
//   //     authPanFront: data.authPanFront?.name ?? null,
//   //     authPanBack: data.authPanBack?.name ?? null,
//   //     authAadhaarFront: data.authAadhaarFront?.name ?? null,
//   //     authAadhaarBack: data.authAadhaarBack?.name ?? null,
//   //     applicantSignatureFile: data.applicantSignatureFile?.name ?? null,
//   //     companySignatureFile: data.companySignatureFile?.name ?? null,
//   //     adminSignatureUrl: adminSignatureUrl || null,
//   //   }

//   //   const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' })
//   //   const url = URL.createObjectURL(blob)
//   //   const a = document.createElement('a')
//   //   a.href = url
//   //   a.download = 'application-details.json'
//   //   document.body.appendChild(a)
//   //   a.click()
//   //   a.remove()
//   //   URL.revokeObjectURL(url)
//   // }

//   return (
//     <div className="container">
//       <div className="header">
//         <div className="header-logo">
//           <i className="fas fa-broadcast-tower"></i>
//           <div>
//             <h1>Click Connect Media Pvt. Ltd.</h1>
//             <p>Digital Marketing & Communication Services</p>
//           </div>
//         </div>
//         <div className="company-info">
//           <p>Office No 301, B Wing, Kemp Plaza, Malad, Mindspace, Malad West</p>
//           <p>Mumbai, Maharashtra 400064</p>
//           <p>info@clickconnectmedia.in | www.clickconnectmedia.in</p>
//           <p>+91 9892631244</p>
//         </div>
//       </div>

//       <div className="form-container">
//         <div className="progress-bar">
//           <div className="progress-line" style={{ width: submitted ? '100%' : `${progressPercentage}%` }}></div>

//           {(
//             [
//               { n: 1, label: 'Organization Details' },
//               { n: 2, label: 'Authorized Signatory' },
//               { n: 3, label: 'Services Required' },
//               { n: 4, label: 'Digital Marketing' },
//               { n: 5, label: 'Communication Services' },
//               { n: 6, label: 'Terms & Conditions' },
//               { n: 7, label: 'Undertaking' },
//             ] as const
//           ).map((s) => {
//             const isActive = !submitted && currentStep === s.n
//             const isCompleted = submitted || (!isActive && s.n < currentStep)
//             return (
//               <div
//                 key={s.n}
//                 className={`step${isActive ? ' active' : ''}${isCompleted ? ' completed' : ''}`}
//                 data-step={s.n}
//               >
//                 <div className="step-circle">{s.n}</div>
//                 <div className="step-label">{s.label}</div>
//               </div>
//             )
//           })}
//         </div>

//         {!submitted ? (
//           <form id="cafForm" onSubmit={onSubmit}>
//             {/* ====================== STEP 1 ====================== */}
//             <div className={`form-step${currentStep === 1 ? ' active' : ''}`} id="step1">
//               <h2 className="form-title">A. Organization Details</h2>

//               <div className="note-box">
//                 <i className="fas fa-info-circle"></i> Version: Feb 2026 | Applicable to Digital Marketing and
//                 Communication Services
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label htmlFor="orgName">Name of Organization *</label>
//                   <input
//                     type="text"
//                     id="orgName"
//                     className={`form-control${errors.orgName ? ' has-error' : ''}`}
//                     value={data.orgName}
//                     onChange={(e) => setData((p) => ({ ...p, orgName: e.target.value }))}
//                     required
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   />
//                   <div className="error-message" style={{ display: errors.orgName ? 'block' : 'none' }}>
//                     {errors.orgName ?? 'Organization name is required'}
//                   </div>
//                 </div>

//                 <div className="form-group">
//                   <label htmlFor="orgPAN">PAN (Entity) *</label>
//                   <input
//                     type="text"
//                     id="orgPAN"
//                     className={`form-control${errors.orgPAN ? ' has-error' : ''}`}
//                     value={data.orgPAN}
//                     onChange={(e) => setData((p) => ({ ...p, orgPAN: e.target.value }))}
//                     required
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   />
//                   <div className="error-message" style={{ display: errors.orgPAN ? 'block' : 'none' }}>
//                     {errors.orgPAN ?? 'PAN is required'}
//                   </div>
//                 </div>
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label htmlFor="orgAddress">Registered Address (Entity) *</label>
//                   <textarea
//                     id="orgAddress"
//                     className={`form-control${errors.orgAddress ? ' has-error' : ''}`}
//                     rows={3}
//                     value={data.orgAddress}
//                     onChange={(e) => setData((p) => ({ ...p, orgAddress: e.target.value }))}
//                     required
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   ></textarea>
//                   <div className="error-message" style={{ display: errors.orgAddress ? 'block' : 'none' }}>
//                     {errors.orgAddress ?? 'Registered address is required'}
//                   </div>
//                 </div>
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label htmlFor="incorpNo">Incorporation Number</label>
//                   <input
//                     type="text"
//                     id="incorpNo"
//                     className="form-control"
//                     value={data.incorpNo}
//                     onChange={(e) => setData((p) => ({ ...p, incorpNo: e.target.value }))}
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   />
//                 </div>

//                 <div className="form-group">
//                   <label htmlFor="incorpDate">Incorporation Date</label>
//                   <input
//                     type="date"
//                     id="incorpDate"
//                     className="form-control"
//                     value={data.incorpDate}
//                     onChange={(e) => setData((p) => ({ ...p, incorpDate: e.target.value }))}
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   />
//                 </div>
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label htmlFor="businessNature">Nature of Business *</label>
//                   <input
//                     type="text"
//                     id="businessNature"
//                     className={`form-control${errors.businessNature ? ' has-error' : ''}`}
//                     value={data.businessNature}
//                     onChange={(e) => setData((p) => ({ ...p, businessNature: e.target.value }))}
//                     required
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   />
//                   <div className="error-message" style={{ display: errors.businessNature ? 'block' : 'none' }}>
//                     {errors.businessNature ?? 'Nature of business is required'}
//                   </div>
//                 </div>

//                 <div className="form-group">
//                   <label htmlFor="gstNumber">GST No.</label>
//                   <input
//                     type="text"
//                     id="gstNumber"
//                     className="form-control"
//                     value={data.gstNumber}
//                     onChange={(e) => setData((p) => ({ ...p, gstNumber: e.target.value }))}
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   />
//                 </div>
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label htmlFor="billingAddress">Billing Address (with Pincode) *</label>
//                   <textarea
//                     id="billingAddress"
//                     className={`form-control${errors.billingAddress ? ' has-error' : ''}`}
//                     rows={3}
//                     value={data.billingAddress}
//                     onChange={(e) => setData((p) => ({ ...p, billingAddress: e.target.value }))}
//                     required
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   ></textarea>
//                   <div className="error-message" style={{ display: errors.billingAddress ? 'block' : 'none' }}>
//                     {errors.billingAddress ?? 'Billing address is required'}
//                   </div>
//                 </div>
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label htmlFor="tanNumber">TAN No. (If applicable)</label>
//                   <input
//                     type="text"
//                     id="tanNumber"
//                     className="form-control"
//                     value={data.tanNumber}
//                     onChange={(e) => setData((p) => ({ ...p, tanNumber: e.target.value }))}
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   />
//                 </div>

//                 <div className="form-group">
//                   <label htmlFor="orgEmail">Official Email ID *</label>
//                   <input
//                     type="email"
//                     id="orgEmail"
//                     className={`form-control${errors.orgEmail ? ' has-error' : ''}`}
//                     value={data.orgEmail}
//                     onChange={(e) => setData((p) => ({ ...p, orgEmail: e.target.value }))}
//                     required
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   />
//                   <div className="error-message" style={{ display: errors.orgEmail ? 'block' : 'none' }}>
//                     {errors.orgEmail ?? 'Valid email is required'}
//                   </div>
//                 </div>
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label htmlFor="orgWebsite">Website</label>
//                   <input
//                     type="url"
//                     id="orgWebsite"
//                     className="form-control"
//                     placeholder="https://"
//                     value={data.orgWebsite}
//                     onChange={(e) => setData((p) => ({ ...p, orgWebsite: e.target.value }))}
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   />
//                 </div>

//                 <div className="form-group">
//                   <label htmlFor="orgContact">Contact No. *</label>
//                   <input
//                     type="tel"
//                     id="orgContact"
//                     className={`form-control${errors.orgContact ? ' has-error' : ''}`}
//                     value={data.orgContact}
//                     onChange={(e) => setData((p) => ({ ...p, orgContact: e.target.value }))}
//                     required
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   />
//                   <div className="error-message" style={{ display: errors.orgContact ? 'block' : 'none' }}>
//                     {errors.orgContact ?? 'Contact number is required'}
//                   </div>
//                 </div>
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label htmlFor="orgAltContact">Alternate Contact No.</label>
//                   <input
//                     type="tel"
//                     id="orgAltContact"
//                     className="form-control"
//                     value={data.orgAltContact}
//                     onChange={(e) => setData((p) => ({ ...p, orgAltContact: e.target.value }))}
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   />
//                 </div>
//               </div>

//               <div
//   style={{
//     width: "100%",
//     display: "flex",
//     justifyContent: "space-between", // left & right corners
//     alignItems: "center",
//     padding: "0 20px",               // thoda left-right margin
//     marginTop: "20px",
//   }}
// >
//   {/* Admin Login – LEFT corner (ONLY inline CSS) */}
//   <button
//     type="button"
//     onClick={() => navigate("/admin/login")}
//     style={{
//       background: "linear-gradient(90deg, #0d6efd, #0b5ed7)",
//       color: "#fff",
//       padding: "12px 22px",
//       borderRadius: "8px",
//       border: "none",
//       cursor: "pointer",
//       fontSize: "16px",
//       display: "flex",
//       alignItems: "center",
//       gap: "8px",
//     }}
//   >
//     Admin Login <i className="fas fa-arrow-right"></i>
//   </button>

//   {/* Next – RIGHT corner (NO CHANGE) */}
//   <button type="button" className="btn btn-next" onClick={() => handleNext(2)}>
//     Next <i className="fas fa-arrow-right"></i>
//   </button>
// </div>

//             </div>

//             {/* ====================== STEP 2 ====================== */}
//             <div className={`form-step${currentStep === 2 ? ' active' : ''}`} id="step2">
//               <h2 className="form-title">B. Authorized Signatory Details</h2>

//               <div className="note-box">
//                 <i className="fas fa-info-circle"></i> Please provide details of the authorized signatory for your
//                 organization.
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label htmlFor="authName">Full Name *</label>
//                   <input
//                     type="text"
//                     id="authName"
//                     className={`form-control${errors.authName ? ' has-error' : ''}`}
//                     value={data.authName}
//                     onChange={(e) => setData((p) => ({ ...p, authName: e.target.value }))}
//                     required
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   />
//                   <div className="error-message" style={{ display: errors.authName ? 'block' : 'none' }}>
//                     {errors.authName ?? 'Authorized person name is required'}
//                   </div>
//                 </div>

//                 <div className="form-group">
//                   <label htmlFor="authPAN">PAN *</label>
//                   <input
//                     type="text"
//                     id="authPAN"
//                     className={`form-control${errors.authPAN ? ' has-error' : ''}`}
//                     value={data.authPAN}
//                     onChange={(e) => setData((p) => ({ ...p, authPAN: e.target.value }))}
//                     required
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   />
//                   <div className="error-message" style={{ display: errors.authPAN ? 'block' : 'none' }}>
//                     {errors.authPAN ?? 'PAN is required'}
//                   </div>
//                 </div>
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label htmlFor="authDesignation">Designation *</label>
//                   <input
//                     type="text"
//                     id="authDesignation"
//                     className={`form-control${errors.authDesignation ? ' has-error' : ''}`}
//                     value={data.authDesignation}
//                     onChange={(e) => setData((p) => ({ ...p, authDesignation: e.target.value }))}
//                     required
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   />
//                   <div className="error-message" style={{ display: errors.authDesignation ? 'block' : 'none' }}>
//                     {errors.authDesignation ?? 'Designation is required'}
//                   </div>
//                 </div>

//                 <div className="form-group">
//                   <label htmlFor="authDOB">Date of Birth *</label>
//                   <input
//                     type="date"
//                     id="authDOB"
//                     className={`form-control${errors.authDOB ? ' has-error' : ''}`}
//                     value={data.authDOB}
//                     onChange={(e) => setData((p) => ({ ...p, authDOB: e.target.value }))}
//                     required
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   />
//                   <div className="error-message" style={{ display: errors.authDOB ? 'block' : 'none' }}>
//                     {errors.authDOB ?? 'Date of birth is required'}
//                   </div>
//                 </div>
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label htmlFor="authMobile">Mobile No. *</label>
//                   <input
//                     type="tel"
//                     id="authMobile"
//                     className={`form-control${errors.authMobile ? ' has-error' : ''}`}
//                     value={data.authMobile}
//                     onChange={(e) => setData((p) => ({ ...p, authMobile: e.target.value }))}
//                     required
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   />
//                   <div className="error-message" style={{ display: errors.authMobile ? 'block' : 'none' }}>
//                     {errors.authMobile ?? 'Mobile number is required'}
//                   </div>
//                 </div>

//                 <div className="form-group">
//                   <label htmlFor="authEmail">Email ID *</label>
//                   <input
//                     type="email"
//                     id="authEmail"
//                     className={`form-control${errors.authEmail ? ' has-error' : ''}`}
//                     value={data.authEmail}
//                     onChange={(e) => setData((p) => ({ ...p, authEmail: e.target.value }))}
//                     required
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   />
//                   <div className="error-message" style={{ display: errors.authEmail ? 'block' : 'none' }}>
//                     {errors.authEmail ?? 'Valid email is required'}
//                   </div>
//                 </div>
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label htmlFor="authNationality">Nationality *</label>
//                   <input
//                     type="text"
//                     id="authNationality"
//                     className={`form-control${errors.authNationality ? ' has-error' : ''}`}
//                     value={data.authNationality}
//                     onChange={(e) => setData((p) => ({ ...p, authNationality: e.target.value }))}
//                     required
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   />
//                   <div className="error-message" style={{ display: errors.authNationality ? 'block' : 'none' }}>
//                     {errors.authNationality ?? 'Nationality is required'}
//                   </div>
//                 </div>

//                 <div className="form-group">
//                   <label htmlFor="correspondenceAddress">Correspondence Address *</label>
//                   <textarea
//                     id="correspondenceAddress"
//                     className={`form-control${errors.correspondenceAddress ? ' has-error' : ''}`}
//                     rows={3}
//                     value={data.correspondenceAddress}
//                     onChange={(e) => setData((p) => ({ ...p, correspondenceAddress: e.target.value }))}
//                     required
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   ></textarea>
//                   <div className="error-message" style={{ display: errors.correspondenceAddress ? 'block' : 'none' }}>
//                     {errors.correspondenceAddress ?? 'Correspondence address is required'}
//                   </div>
//                 </div>
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label>If not Owner/Director/Partner:</label>
//                   <div className="checkbox-group">
//                     <input
//                       type="checkbox"
//                       id="authLetter"
//                       checked={data.authLetter}
//                       onChange={(e) => setData((p) => ({ ...p, authLetter: e.target.checked }))}
//                     />
//                     <label htmlFor="authLetter">Authorization Letter Attached</label>
//                   </div>
//                   <div className="checkbox-group">
//                     <input
//                       type="checkbox"
//                       id="idProof"
//                       checked={data.idProof}
//                       onChange={(e) => setData((p) => ({ ...p, idProof: e.target.checked }))}
//                     />
//                     <label htmlFor="idProof">ID Proof Attached</label>
//                   </div>
//                 </div>
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label>PAN Card (Front &amp; Back) *</label>
//                   <input
//                     type="file"
//                     className={`form-control${errors.authPanFront || errors.authPanBack ? ' has-error' : ''}`}
//                     accept="image/*"
//                     onChange={(e) =>
//                       setData((p) => ({
//                         ...p,
//                         authPanFront: e.target.files?.[0] ?? null,
//                       }))
//                     }
//                   />
//                   <div className="error-message" style={{ display: errors.authPanFront ? 'block' : 'none' }}>
//                     {errors.authPanFront ?? 'PAN card front image is required'}
//                   </div>
//                   <input
//                     type="file"
//                     className={`form-control${errors.authPanBack ? ' has-error' : ''}`}
//                     accept="image/*"
//                     style={{ marginTop: 10 }}
//                     onChange={(e) =>
//                       setData((p) => ({
//                         ...p,
//                         authPanBack: e.target.files?.[0] ?? null,
//                       }))
//                     }
//                   />
//                   <div className="error-message" style={{ display: errors.authPanBack ? 'block' : 'none' }}>
//                     {errors.authPanBack ?? 'PAN card back image is required'}
//                   </div>
//                 </div>

//                 <div className="form-group">
//                   <label>Aadhaar Card (Front &amp; Back) *</label>
//                   <input
//                     type="file"
//                     className={`form-control${errors.authAadhaarFront || errors.authAadhaarBack ? ' has-error' : ''}`}
//                     accept="image/*"
//                     onChange={(e) =>
//                       setData((p) => ({
//                         ...p,
//                         authAadhaarFront: e.target.files?.[0] ?? null,
//                       }))
//                     }
//                   />
//                   <div className="error-message" style={{ display: errors.authAadhaarFront ? 'block' : 'none' }}>
//                     {errors.authAadhaarFront ?? 'Aadhaar card front image is required'}
//                   </div>
//                   <input
//                     type="file"
//                     className={`form-control${errors.authAadhaarBack ? ' has-error' : ''}`}
//                     accept="image/*"
//                     style={{ marginTop: 10 }}
//                     onChange={(e) =>
//                       setData((p) => ({
//                         ...p,
//                         authAadhaarBack: e.target.files?.[0] ?? null,
//                       }))
//                     }
//                   />
//                   <div className="error-message" style={{ display: errors.authAadhaarBack ? 'block' : 'none' }}>
//                     {errors.authAadhaarBack ?? 'Aadhaar card back image is required'}
//                   </div>
//                 </div>
//               </div>

//               <div className="form-navigation">
//                 <button type="button" className="btn btn-prev" onClick={() => navigateToStep(1)}>
//                   <i className="fas fa-arrow-left"></i> Previous
//                 </button>
//                 <button type="button" className="btn btn-next" onClick={() => handleNext(3)}>
//                   Next <i className="fas fa-arrow-right"></i>
//                 </button>
//               </div>
//             </div>

//             {/* ====================== STEP 3 ====================== */}
//             <div className={`form-step${currentStep === 3 ? ' active' : ''}`} id="step3">
//               {/* SAME AS YOUR CODE */}
//               <h2 className="form-title">C. Service Details</h2>

//               <div className="note-box">
//                 <i className="fas fa-info-circle"></i> Tick the services opted (multiple selections allowed). Commercial
//                 terms (pricing, validity, scope and timelines) shall be as per the final proposal / email / invoice
//                 shared with the Client.
//               </div>

//               <h3 className="form-subtitle">Select Services Required:</h3>

//               <div className="services-grid">
//                 {(
//                   [
//                     { value: 'bulk-sms', label: 'Bulk SMS', dataService: 'sms' },
//                     { value: 'bulk-whatsapp', label: 'Bulk WhatsApp', dataService: 'whatsapp' },
//                     { value: 'rcs-sms', label: 'RCS SMS', dataService: 'rcs' },
//                     { value: 'ivr-voice', label: 'IVR Voice Calls', dataService: 'ivr' },
//                     { value: 'social-media', label: 'Social Media', dataService: 'social' },
//                     { value: 'website-design', label: 'Website Design / Development', dataService: 'website' },
//                     { value: 'digital-marketing', label: 'Digital Marketing (Meta/Google Ads)', dataService: 'digital' },
//                     { value: 'graphic-design', label: 'Graphic Design', dataService: 'graphic' },
//                     { value: 'paper-insert', label: 'Paper Insert / Distribution', dataService: 'paper' },
//                     { value: 'seo-gmb', label: 'SEO / GMB', dataService: 'seo' },
//                   ] as const
//                 ).map((s) => {
//                   const checked = data.services.includes(s.value)
//                   return (
//                     <div
//                       key={s.value}
//                       className={`service-option${checked ? ' selected' : ''}`}
//                       data-service={s.dataService}
//                       onClick={(e) => {
//                         const target = e.target as HTMLElement
//                         if (target instanceof HTMLInputElement && target.type === 'checkbox') return
//                         toggleService(s.value)
//                       }}
//                     >
//                       <label>
//                         <input
//                           type="checkbox"
//                           name="service"
//                           value={s.value}
//                           checked={checked}
//                           onChange={() => toggleService(s.value)}
//                         />{' '}
//                         {s.label}
//                       </label>
//                     </div>
//                   )
//                 })}
//               </div>

//               <div
//                 className="error-message"
//                 id="serviceError"
//                 style={{ textAlign: 'center', marginTop: 10, display: errors.serviceError ? 'block' : 'none' }}
//               >
//                 {errors.serviceError ?? 'Please select at least one service'}
//               </div>

//               <div className="form-navigation">
//                 <button type="button" className="btn btn-prev" onClick={() => navigateToStep(2)}>
//                   <i className="fas fa-arrow-left"></i> Previous
//                 </button>
//                 <button type="button" className="btn btn-next" onClick={() => handleNext(4)}>
//                   Next <i className="fas fa-arrow-right"></i>
//                 </button>
//               </div>
//             </div>

//             {/* ====================== STEP 4 ====================== */}
//             <div className={`form-step${currentStep === 4 ? ' active' : ''}`} id="step4">
//               {/* SAME AS YOUR CODE */}
//               <h2 className="form-title">D. Digital Marketing CAF (Meta / Google / SMM / SEO)</h2>

//               <div className="note-box">
//                 <i className="fas fa-info-circle"></i> This section applies to performance marketing and organic
//                 marketing services (Meta Ads, Google Ads, Social Media Management and SEO).
//               </div>

//               <h3 className="form-subtitle">1) Client Requirements (Mandatory)</h3>

//               <div className="requirements-list">
//                 <li>Business details and approved brand assets (logo, colors, brand guidelines)</li>
//                 <li>Website / landing page URL and access for tracking setup (Pixel/GA4/GTM), if applicable</li>
//                 <li>Meta Business Manager and Ad Account access (Partner/Employee access)</li>
//                 <li>
//                   Google Ads account access, GA4/GSC access (if available) and Google Business Profile access (for
//                   Local/Maps)
//                 </li>
//                 <li>Verified domain/email and phone number for lead routing (Calls/WhatsApp/CRM)</li>
//                 <li>
//                   Service/product details, offer, location targeting, audience restrictions and negative list (if
//                   required)
//                 </li>
//                 <li>Compliance approvals for creatives and copy (claims, pricing, disclaimers, RERA where applicable)</li>
//               </div>

//               <div className="checkbox-group">
//                 <input
//                   type="checkbox"
//                   id="digitalRequirements"
//                   checked={data.digitalRequirements}
//                   onChange={(e) => setData((p) => ({ ...p, digitalRequirements: e.target.checked }))}
//                   required
//                 />
//                 <label htmlFor="digitalRequirements">
//                   We confirm that we will provide all the above requirements as needed for the digital marketing
//                   services.
//                 </label>
//                 <div className="error-message" style={{ display: errors.digitalRequirements ? 'block' : 'none' }}>
//                   {errors.digitalRequirements ?? 'You must confirm the requirements'}
//                 </div>
//               </div>

//               <h3 className="form-subtitle">2) Key Notes (Ads & Results)</h3>

//               <div className="requirements-list">
//                 <li>Ad spend/budget is separate and payable by Client unless explicitly included in writing</li>
//                 <li>
//                   Platform approvals and results depend on policies, competition, audience behavior and market
//                   conditions
//                 </li>
//                 <li>
//                   Service Provider does not guarantee a fixed number of leads/sales/ROI or specific ranking positions
//                 </li>
//                 <li>Third-party tools (CRM, call tracking, landing pages, automation) if used may have separate costs</li>
//               </div>

//               <div className="checkbox-group">
//                 <input
//                   type="checkbox"
//                   id="digitalNotes"
//                   checked={data.digitalNotes}
//                   onChange={(e) => setData((p) => ({ ...p, digitalNotes: e.target.checked }))}
//                   required
//                 />
//                 <label htmlFor="digitalNotes">
//                   We acknowledge and accept the key notes regarding ad spend, results and third-party tools.
//                 </label>
//                 <div className="error-message" style={{ display: errors.digitalNotes ? 'block' : 'none' }}>
//                   {errors.digitalNotes ?? 'You must acknowledge the key notes'}
//                 </div>
//               </div>

//               <div className="form-navigation">
//                 <button type="button" className="btn btn-prev" onClick={() => navigateToStep(3)}>
//                   <i className="fas fa-arrow-left"></i> Previous
//                 </button>
//                 <button type="button" className="btn btn-next" onClick={() => handleNext(5)}>
//                   Next <i className="fas fa-arrow-right"></i>
//                 </button>
//               </div>
//             </div>

//             {/* ====================== STEP 5 ====================== */}
//             <div className={`form-step${currentStep === 5 ? ' active' : ''}`} id="step5">
//               {/* SAME AS YOUR CODE */}
//               <h2 className="form-title">E. Bulk SMS / WhatsApp / IVR / RCS CAF (DLT, Templates, Opt-in & Compliance)</h2>

//               <div className="note-box">
//                 <i className="fas fa-info-circle"></i> This section applies to communication services. Requirements are
//                 stricter due to telecom and platform regulations.
//               </div>

//               <h3 className="form-subtitle">1) SMS (DLT) Requirements</h3>

//               <div className="requirements-list">
//                 <li>DLT entity registration under the Client's legal entity (as per telecom norms)</li>
//                 <li>Approved Sender IDs/Headers and message templates registered on DLT before activation</li>
//                 <li>Client to provide required documents for DLT registration and verification (as applicable)</li>
//                 <li>Client shall ensure SMS is sent only to consented recipients and as per TRAI/DoT guidelines</li>
//               </div>

//               <h3 className="form-subtitle">2) WhatsApp Business (Official API) Requirements</h3>

//               <div className="requirements-list">
//                 <li>Meta Business Manager access and business verification documents (if required by Meta)</li>
//                 <li>Display name and phone number onboarding; WABA setup as per Meta policies</li>
//                 <li>Template messages require pre-approval; templates must be compliant and non-misleading</li>
//                 <li>Strict opt-in: Client must maintain proof of user opt-in/consent and share it on request</li>
//                 <li>Opt-out mechanism: Client must honor STOP/UNSUBSCRIBE requests and update lists accordingly</li>
//                 <li>Conversation-based billing applies as per WhatsApp pricing policies (charged by Meta/partner)</li>
//               </div>

//               <h3 className="form-subtitle">3) IVR / Voice Calls Requirements</h3>

//               <div className="requirements-list">
//                 <li>Calling database must be lawful and consent-based; unsolicited calls are prohibited</li>
//                 <li>Client must follow DND/scrubbing and calling time restrictions as per applicable rules</li>
//                 <li>Voice script/content must be approved by Client and must be compliant and non-deceptive</li>
//                 <li>Delivery depends on operator/network; call connect and pickup rates are not guaranteed</li>
//               </div>

//               <h3 className="form-subtitle">4) RCS Messaging Requirements</h3>

//               <div className="requirements-list">
//                 <li>Brand/agent setup and verification is mandatory (as per RCS platform requirements)</li>
//                 <li>
//                   Cards, carousels, buttons and rich templates are subject to platform approval and device/network
//                   availability
//                 </li>
//                 <li>Client must ensure content compliance and consent-based messaging</li>
//                 <li>Fallback to SMS may occur where RCS is not supported; billing applies accordingly</li>
//               </div>

//               <h3 className="form-subtitle">5) Opt-in / Consent Undertaking</h3>

//               <div className="requirements-list">
//                 <li>Client confirms that recipient data is collected lawfully and with explicit consent (opt-in)</li>
//                 <li>Client shall maintain verifiable consent records (date/time/source) and share proof when required</li>
//                 <li>Client shall immediately remove recipients who opt-out and will not re-add without fresh consent</li>
//                 <li>Service Provider may suspend services if consent is doubtful or complaints/regulatory notices arise</li>
//               </div>

//               <div className="checkbox-group">
//                 <input
//                   type="checkbox"
//                   id="communicationCompliance"
//                   checked={data.communicationCompliance}
//                   onChange={(e) => setData((p) => ({ ...p, communicationCompliance: e.target.checked }))}
//                   required
//                 />
//                 <label htmlFor="communicationCompliance">
//                   We confirm that we will comply with all the above requirements for communication services.
//                 </label>
//                 <div className="error-message" style={{ display: errors.communicationCompliance ? 'block' : 'none' }}>
//                   {errors.communicationCompliance ?? 'You must confirm compliance with communication requirements'}
//                 </div>
//               </div>

//               <div className="form-navigation">
//                 <button type="button" className="btn btn-prev" onClick={() => navigateToStep(4)}>
//                   <i className="fas fa-arrow-left"></i> Previous
//                 </button>
//                 <button type="button" className="btn btn-next" onClick={() => handleNext(6)}>
//                   Next <i className="fas fa-arrow-right"></i>
//                 </button>
//               </div>
//             </div>

//             {/* ====================== STEP 6 ====================== */}
//             <div className={`form-step${currentStep === 6 ? ' active' : ''}`} id="step6">
//               {/* SAME AS YOUR CODE */}
//               <h2 className="form-title">Terms & Conditions</h2>

//               <div className="terms-container">
//                 <div className="terms-section">
//                   <h4>1. Scope of Services</h4>
//                   <p>
//                     Services will be provided as per the mutually agreed scope in the proposal/email/invoice, including
//                     deliverables, timelines, and reporting format. Any change in scope will be treated as additional work
//                     and may require revised commercials and timelines.
//                   </p>
//                 </div>

//                 <div className="terms-section">
//                   <h4>2. Payments, Credits & Taxes</h4>
//                   <p>
//                     Unless otherwise agreed in writing, services are on prepaid or advance payment basis. Payments once
//                     received are non-refundable after service initiation, approvals, or account setup. Any prepaid
//                     credits (SMS/WhatsApp/Voice/RCS) are valid for the agreed validity period and expire thereafter;
//                     unused credits are non-refundable.
//                   </p>
//                 </div>

//                 <div className="terms-section">
//                   <h4>3. Client Responsibilities</h4>
//                   <p>
//                     Client shall provide accurate business details, documents, logos/brand assets, and timely approvals
//                     required for setup and execution. Delays in approvals or non-availability of required inputs may
//                     impact delivery timelines and outcomes.
//                   </p>
//                 </div>

//                 <div className="terms-section">
//                   <h4>4. Regulatory & Platform Compliance</h4>
//                   <p>
//                     Client is solely responsible for ensuring that all content and communication sent through the
//                     services complies with applicable laws and regulations, including TRAI/DoT guidelines and platform
//                     policies (Meta/Google/WhatsApp).
//                   </p>
//                 </div>

//                 <div className="terms-section">
//                   <h4>5. Delivery, Reporting & Third-Party Dependencies</h4>
//                   <p>
//                     Delivery of SMS/Voice/RCS/WhatsApp depends on telecom operators, network availability, and
//                     third-party platform constraints; delays/outages beyond Service Provider control are not the Service
//                     Provider's liability.
//                   </p>
//                 </div>

//                 <div className="terms-section">
//                   <h4>6. Performance Disclaimer (Marketing & Ads)</h4>
//                   <p>
//                     Service Provider does not guarantee a specific number of leads, sales, revenue, ROI, or ranking
//                     outcomes. Results depend on market conditions, audience behavior, offer attractiveness, landing page
//                     quality, and platform algorithm/policy changes.
//                   </p>
//                 </div>

//                 <div className="terms-section">
//                   <h4>7. Account Security & Confidentiality</h4>
//                   <p>
//                     Client is responsible for securing login credentials, API keys, and access tokens; Service Provider
//                     is not liable for unauthorized use due to compromised credentials. Both parties shall maintain
//                     confidentiality of proprietary or sensitive information shared during the engagement.
//                   </p>
//                 </div>

//                 <div className="terms-section">
//                   <h4>8. Suspension, Termination & Refund Policy</h4>
//                   <p>
//                     Either party may terminate this arrangement by giving 15 days written notice unless otherwise agreed
//                     in writing. No refund shall be provided for unused prepaid credits or partially delivered services
//                     after initiation.
//                   </p>
//                 </div>

//                 <div className="terms-section">
//                   <h4>9. Ownership & Data</h4>
//                   <p>
//                     Client retains ownership of brand assets, content, and recipient data provided by the Client.
//                     Service Provider may retain system logs and billing records for compliance, audit, and dispute
//                     resolution purposes.
//                   </p>
//                 </div>

//                 <div className="terms-section">
//                   <h4>10. Governing Law & Jurisdiction</h4>
//                   <p>
//                     This arrangement shall be governed by the laws of India. Any dispute shall be subject to the
//                     exclusive jurisdiction of courts located in Mumbai, Maharashtra.
//                   </p>
//                 </div>
//               </div>

//               <div className="checkbox-group">
//                 <input
//                   type="checkbox"
//                   id="termsAgreement"
//                   checked={data.termsAgreement}
//                   onChange={(e) => setData((p) => ({ ...p, termsAgreement: e.target.checked }))}
//                   required
//                 />
//                 <label htmlFor="termsAgreement">
//                   I have read, understood, and agree to be bound by all the Terms and Conditions stated above.
//                 </label>
//                 <div className="error-message" style={{ display: errors.termsAgreement ? 'block' : 'none' }}>
//                   {errors.termsAgreement ?? 'You must accept the terms and conditions'}
//                 </div>
//               </div>

//               <div className="form-navigation">
//                 <button type="button" className="btn btn-prev" onClick={() => navigateToStep(5)}>
//                   <i className="fas fa-arrow-left"></i> Previous
//                 </button>
//                 <button type="button" className="btn btn-next" onClick={() => handleNext(7)}>
//                   Next <i className="fas fa-arrow-right"></i>
//                 </button>
//               </div>
//             </div>

//             {/* ====================== STEP 7 ====================== */}
//             <div className={`form-step${currentStep === 7 ? ' active' : ''}`} id="step7">
//               <h2 className="form-title">Customer Undertaking</h2>

//               <div className="note-box">
//                 <i className="fas fa-info-circle"></i> By signing below, the Client confirms that the information
//                 provided in this CAF is true and accurate, and accepts all financial and legal responsibilities arising
//                 from the services.
//               </div>

//               <div className="signature-container">
//                 {/* ---------- Applicant signature (mandatory) ---------- */}
//                 <div className="signature-box">
//                   <p>
//                     <strong>For the Client (Applicant)</strong>
//                   </p>
//                   <div className="signature-line" id="applicantSignatureLine">
//                     Signature (upload image below)
//                   </div>
//                   <p style={{ textAlign: 'center', marginTop: 5 }}>Signature</p>
//                   <input
//                     type="text"
//                     className={`form-control${errors.applicantName ? ' has-error' : ''}`}
//                     id="applicantName"
//                     placeholder="Enter Applicant Name"
//                     value={data.applicantName}
//                     onChange={(e) => setData((p) => ({ ...p, applicantName: e.target.value }))}
//                     required
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   />
//                   <div className="error-message" style={{ display: errors.applicantName ? 'block' : 'none' }}>
//                     {errors.applicantName ?? 'Applicant name is required'}
//                   </div>

//                   <input
//                     type="date"
//                     className={`form-control${errors.applicantDate ? ' has-error' : ''}`}
//                     id="applicantDate"
//                     style={{ marginTop: 15 }}
//                     value={data.applicantDate}
//                     onChange={(e) => setData((p) => ({ ...p, applicantDate: e.target.value }))}
//                     required
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   />
//                   <div className="error-message" style={{ display: errors.applicantDate ? 'block' : 'none' }}>
//                     {errors.applicantDate ?? 'Date is required'}
//                   </div>

//                   <input
//                     type="file"
//                     className={`form-control${errors.applicantSignatureFile ? ' has-error' : ''}`}
//                     accept="image/*"
//                     style={{ marginTop: 15 }}
//                     onChange={(e) =>
//                       setData((p) => ({
//                         ...p,
//                         applicantSignatureFile: e.target.files?.[0] ?? null,
//                       }))
//                     }
//                   />
//                   <div className="error-message" style={{ display: errors.applicantSignatureFile ? 'block' : 'none' }}>
//                     {errors.applicantSignatureFile ?? 'Applicant signature image is required'}
//                   </div>
//                 </div>

//                 {/* ---------- Company signature (AUTO from admin) ---------- */}
//                 <div className="signature-box">
//                   <p>
//                     <strong>For Click Connect Media Pvt. Ltd.</strong>
//                   </p>

//                   <div className="signature-line" id="companySignatureLine" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//                     {adminSigLoading ? (
//                       <span>Loading admin signature...</span>
//                     ) : adminSignatureUrl ? (
//                       <img
//                         src={adminSignatureUrl}
//                         alt="Authorized Signature (Admin)"
//                         style={{ maxWidth: '100%', maxHeight: 120, objectFit: 'contain' }}
//                       />
//                     ) : (
//                       <span>Signature (upload image below)</span>
//                     )}
//                   </div>

//                   <p style={{ textAlign: 'center', marginTop: 5 }}>Authorized Signatory</p>

//                   <input
//                     type="text"
//                     className="form-control"
//                     id="companySignatory"
//                     placeholder="Enter Authorized Signatory Name"
//                     value={data.companySignatory}
//                     onChange={(e) => setData((p) => ({ ...p, companySignatory: e.target.value }))}
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   />

//                   <input
//                     type="date"
//                     className="form-control"
//                     id="companyDate"
//                     style={{ marginTop: 15 }}
//                     value={data.companyDate}
//                     onChange={(e) => setData((p) => ({ ...p, companyDate: e.target.value }))}
//                     onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
//                     onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
//                   />

//                   {/* Keep upload input (NO removal), but admin signature present => disable */}
//                   <input
//                     type="file"
//                     className={`form-control${errors.companySignatureFile ? ' has-error' : ''}`}
//                     accept="image/*"
//                     style={{ marginTop: 15, opacity: adminSignatureUrl ? 0.6 : 1 }}
//                     disabled={!!adminSignatureUrl}
//                     onChange={(e) =>
//                       setData((p) => ({
//                         ...p,
//                         companySignatureFile: e.target.files?.[0] ?? null,
//                       }))
//                     }
//                   />
//                   {adminSignatureUrl ? (
//                     <div style={{ fontSize: 12, marginTop: 6, opacity: 0.8 }}>
//                       Admin signature auto-loaded. Upload not required.
//                     </div>
//                   ) : null}

//                   <div className="error-message" style={{ display: errors.companySignatureFile ? 'block' : 'none' }}>
//                     {errors.companySignatureFile ?? 'Company authorized signatory signature image is required'}
//                   </div>
//                 </div>
//               </div>

//               <div className="note-box" style={{ marginTop: 30 }}>
//                 <i className="fas fa-exclamation-triangle"></i> Company Stamp: To be affixed by Click Connect Media upon
//                 processing
//               </div>

//               <div className="form-navigation">
//                 <button type="button" className="btn btn-prev" onClick={() => navigateToStep(6)}>
//                   <i className="fas fa-arrow-left"></i> Previous
//                 </button>
//                 <button type="submit" className="btn btn-submit" style={{ display: 'block' }}>
//                   Submit Application <i className="fas fa-paper-plane"></i>
//                 </button>
//               </div>
//             </div>
//           </form>
//         ) : (
//           <div className="success-message" id="successMessage" style={{ display: 'block' }}>
//             <div className="success-icon">
//               <i className="fas fa-check-circle"></i>
//             </div>
//             <h2>Application Submitted Successfully!</h2>
//             <p>Thank you for submitting your Customer Application Form to Click Connect Media Pvt. Ltd.</p>
//             <p>Our team will review your application and contact you within 2 business days.</p>
//             <p style={{ marginTop: 30 }}>
//               <button
//                 type="button"
//                 className="btn"
//                 id="newApplication"
//                 style={{ background: 'linear-gradient(to right, #2c3e50, #3498db)', color: 'white' }}
//                 onClick={resetAll}
//               >
//                 <i className="fas fa-plus"></i> Start New Application
//               </button>
//             </p>
//             <p style={{ marginTop: 10 }}>
//               {/* <button
//                 type="button"
//                 className="btn"
//                 style={{ background: 'linear-gradient(to right, #27ae60, #2ecc71)', color: 'white' }}
//                 onClick={handleDownload}
//               >
//                 <i className="fas fa-download"></i> Download Application Details
//               </button> */}
//             </p>
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }




import React, { useEffect, useMemo, useState } from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";

type StepNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7;

type ApplicantType = "individual" | "company" | "ngo";

type FormData = {
  applicantType: ApplicantType;

  // Step 1
  orgName: string;
  orgPAN: string;
  orgAddress: string;
  incorpNo: string;
  incorpDate: string;
  businessNature: string;
  gstNumber: string;
  billingAddress: string;
  tanNumber: string;
  orgEmail: string;
  orgWebsite: string;
  orgContact: string;
  orgAltContact: string;

  // Step 2
  authName: string;
  authPAN: string;
  authDesignation: string;
  authDOB: string;
  authMobile: string;
  authEmail: string;
  authNationality: string;
  correspondenceAddress: string;
  authLetter: boolean;
  idProof: boolean;

  // Uploads (existing)
  authPanFront: File | null;
  authPanBack: File | null;
  authAadhaarFront: File | null;
  authAadhaarBack: File | null;

  // Extra uploads based on applicant type
  ngoRegistrationCert: File | null;

  services: string[];

  digitalRequirements: boolean;
  digitalNotes: boolean;

  communicationCompliance: boolean;

  termsAgreement: boolean;

  applicantName: string;
  applicantDate: string;
  applicantSignatureFile: File | null;
  companySignatory: string;
  companyDate: string;
  companySignatureFile: File | null;
};

type Errors = Partial<Record<keyof FormData | "serviceError", string>>;

const TOTAL_STEPS = 7;

function todayISODate() {
  return new Date().toISOString().split("T")[0] ?? "";
}

function isValidEmail(email: string) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function bumpGroup(el: HTMLElement | null, bump: boolean) {
  if (!el) return;
  el.style.transform = bump ? "translateY(-5px)" : "translateY(0)";
  el.style.transition = "transform 0.3s ease";
}

export default function Home() {
  const initialData = useMemo<FormData>(() => {
    const today = todayISODate();
    return {
      applicantType: "company",

      orgName: "",
      orgPAN: "",
      orgAddress: "",
      incorpNo: "",
      incorpDate: "",
      businessNature: "",
      gstNumber: "",
      billingAddress: "",
      tanNumber: "",
      orgEmail: "",
      orgWebsite: "",
      orgContact: "",
      orgAltContact: "",

      authName: "",
      authPAN: "",
      authDesignation: "",
      authDOB: "",
      authMobile: "",
      authEmail: "",
      authNationality: "",
      correspondenceAddress: "",
      authLetter: false,
      idProof: false,

      authPanFront: null,
      authPanBack: null,
      authAadhaarFront: null,
      authAadhaarBack: null,

      ngoRegistrationCert: null,

      services: [],

      digitalRequirements: false,
      digitalNotes: false,

      communicationCompliance: false,

      termsAgreement: false,

      applicantName: "",
      applicantDate: today,
      applicantSignatureFile: null,
      companySignatory: "",
      companyDate: today,
      companySignatureFile: null,
    };
  }, []);

  const [currentStep, setCurrentStep] = useState<StepNumber>(1);
  const [data, setData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  // ✅ Admin signature auto-load
  const [adminSignatureUrl, setAdminSignatureUrl] = useState<string>("");
  const [adminSigLoading, setAdminSigLoading] = useState(false);

  const navigate = useNavigate();
  const progressPercentage = ((currentStep - 1) / (TOTAL_STEPS - 1)) * 100;

  function absolutize(url: string) {
    if (!url) return "";
    if (url.startsWith("http://") || url.startsWith("https://")) return url;

    const base =
      (api as any)?.defaults?.baseURL ||
      import.meta.env.VITE_API_BASE ||
      "https://api.customeronboarding.clickconnectmedia.cloud";

    return `${String(base).replace(/\/$/, "")}${url.startsWith("/") ? "" : "/"}${url}`;
  }

  useEffect(() => {
    let mounted = true;

    async function loadAdminSignature() {
      setAdminSigLoading(true);
      try {
        const endpoints = [
          "/api/company-signature/",
          "/api/admin-signature/",
          "/api/settings/company-signature/",
        ];

        let found = "";
        for (const ep of endpoints) {
          try {
            const res = await api.get(ep);
            const raw =
              res?.data?.signature_url ||
              res?.data?.signature ||
              res?.data?.company_signature_url ||
              res?.data?.signature_image_url ||
              res?.data?.url ||
              "";

            if (raw) {
              found = String(raw);
              break;
            }
          } catch {
            // try next
          }
        }

        const finalUrl = absolutize(found);
        if (mounted) setAdminSignatureUrl(finalUrl || "");
      } finally {
        if (mounted) setAdminSigLoading(false);
      }
    }

    loadAdminSignature();
    return () => {
      mounted = false;
    };
  }, []);

  function validateStep(step: StepNumber) {
    const nextErrors: Errors = {};

    switch (step) {
      case 1: {
        // Applicant type must be selected
        if (!data.applicantType) nextErrors.applicantType = "Please select applicant type";

        if (!data.orgName.trim()) nextErrors.orgName = "Organization name is required";
        if (!data.orgAddress.trim()) nextErrors.orgAddress = "Registered address is required";
        if (!data.businessNature.trim()) nextErrors.businessNature = "Nature of business is required";
        if (!data.billingAddress.trim()) nextErrors.billingAddress = "Billing address is required";
        if (!data.orgEmail.trim() || !isValidEmail(data.orgEmail)) nextErrors.orgEmail = "Valid email is required";
        if (!data.orgContact.trim()) nextErrors.orgContact = "Contact number is required";

        // Conditional mandatory based on applicant type
        if (data.applicantType === "company") {
          if (!data.orgPAN.trim()) nextErrors.orgPAN = "PAN is required (Company)";
          if (!data.gstNumber.trim()) nextErrors.gstNumber = "GST No. is required (Company)";
        } else if (data.applicantType === "ngo") {
          if (!data.orgPAN.trim()) nextErrors.orgPAN = "PAN is required (NGO)";
          if (!data.ngoRegistrationCert) nextErrors.ngoRegistrationCert = "NGO Registration Certificate is required";
        } else if (data.applicantType === "individual") {
          // for individual — PAN is optional, Aadhaar uploads mandatory in step 2
          // (Keeping orgPAN optional for individual)
        }

        break;
      }

      case 2: {
        if (!data.authName.trim()) nextErrors.authName = "Authorized person name is required";
        if (!data.authDesignation.trim()) nextErrors.authDesignation = "Designation is required";
        if (!data.authDOB) nextErrors.authDOB = "Date of birth is required";
        if (!data.authMobile.trim()) nextErrors.authMobile = "Mobile number is required";
        if (!data.authEmail.trim() || !isValidEmail(data.authEmail)) nextErrors.authEmail = "Valid email is required";
        if (!data.authNationality.trim()) nextErrors.authNationality = "Nationality is required";
        if (!data.correspondenceAddress.trim()) nextErrors.correspondenceAddress = "Correspondence address is required";

        // Conditional mandatory uploads
        if (data.applicantType === "company" || data.applicantType === "ngo") {
          if (!data.authPAN.trim()) nextErrors.authPAN = "PAN is required";
          if (!data.authPanFront) nextErrors.authPanFront = "PAN card front image is required";
          if (!data.authPanBack) nextErrors.authPanBack = "PAN card back image is required";
        } else {
          // individual
          if (!data.authAadhaarFront) nextErrors.authAadhaarFront = "Aadhaar card front image is required";
          if (!data.authAadhaarBack) nextErrors.authAadhaarBack = "Aadhaar card back image is required";
        }

        break;
      }

      case 3: {
        if (data.services.length === 0) nextErrors.serviceError = "Please select at least one service";
        break;
      }

      case 4: {
        if (!data.digitalRequirements) nextErrors.digitalRequirements = "You must confirm the requirements";
        if (!data.digitalNotes) nextErrors.digitalNotes = "You must acknowledge the key notes";
        break;
      }

      case 5: {
        if (!data.communicationCompliance)
          nextErrors.communicationCompliance = "You must confirm compliance with communication requirements";
        break;
      }

      case 6: {
        if (!data.termsAgreement) nextErrors.termsAgreement = "You must accept the terms and conditions";
        break;
      }

      case 7: {
        if (!data.applicantName.trim()) nextErrors.applicantName = "Applicant name is required";
        if (!data.applicantDate) nextErrors.applicantDate = "Date is required";

        if (!data.applicantSignatureFile) nextErrors.applicantSignatureFile = "Applicant signature image is required";

        if (!adminSignatureUrl && !data.companySignatureFile) {
          nextErrors.companySignatureFile = "Company authorized signatory signature image is required";
        }
        break;
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function navigateToStep(step: StepNumber) {
    setErrors({});
    setCurrentStep(step);

    // ✅ when switching steps, scroll to top of form container
    requestAnimationFrame(() => {
      const el = document.querySelector(".form-container");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function handleNext(next: StepNumber) {
    if (validateStep(currentStep)) navigateToStep(next);
  }

  function toggleService(value: string) {
    setData((prev) => {
      const exists = prev.services.includes(value);
      return {
        ...prev,
        services: exists ? prev.services.filter((s) => s !== value) : [...prev.services, value],
      };
    });
  }

  function resetAll() {
    setSubmitted(false);
    setCurrentStep(1);
    setErrors({});
    setData(initialData);
  }

  // ✅ submit using api (services/api.js)
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validateStep(currentStep)) return;

    try {
      const fd = new FormData();

      Object.entries(data).forEach(([k, v]) => {
        if (v === null || v === undefined) return;
        if (Array.isArray(v)) {
          if (k === "services") v.forEach((s) => fd.append("services", s));
          return;
        }
        if (v instanceof File) return;
        if (typeof v === "boolean") fd.append(k, v ? "true" : "false");
        else fd.append(k, String(v));
      });

      // Files (conditional)
      if (data.authPanFront) fd.append("authPanFront", data.authPanFront);
      if (data.authPanBack) fd.append("authPanBack", data.authPanBack);
      if (data.authAadhaarFront) fd.append("authAadhaarFront", data.authAadhaarFront);
      if (data.authAadhaarBack) fd.append("authAadhaarBack", data.authAadhaarBack);
      if (data.ngoRegistrationCert) fd.append("ngoRegistrationCert", data.ngoRegistrationCert);

      if (data.applicantSignatureFile) fd.append("applicantSignatureFile", data.applicantSignatureFile);

      if (!adminSignatureUrl && data.companySignatureFile) {
        fd.append("companySignatureFile", data.companySignatureFile);
      }

      // ✅ IMPORTANT: actually call backend
      await api.post("/api/applications/", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSubmitted(true);
    } catch (err: any) {
      const backendErr = err?.response?.data;
      alert("Submit failed: " + (backendErr ? JSON.stringify(backendErr) : err?.message || "Unknown error"));
    }
  }

  const isIndividual = data.applicantType === "individual";
  const isCompany = data.applicantType === "company";
  const isNGO = data.applicantType === "ngo";

  return (
    <div className="container">
      <div className="header">
        <div className="header-logo">
          <i className="fas fa-broadcast-tower"></i>
          <div>
            <h1>Click Connect Media Pvt. Ltd.</h1>
            <p>Digital Marketing & Communication Services</p>
          </div>
        </div>
        <div className="company-info">
          <p>Office No 301, B Wing, Kemp Plaza, Malad, Mindspace, Malad West</p>
          <p>Mumbai, Maharashtra 400064</p>
          <p>info@clickconnectmedia.in | www.clickconnectmedia.in</p>
          <p>+91 9892631244</p>
        </div>
      </div>

      <div className="form-container">
        <div className="progress-bar">
          <div className="progress-line" style={{ width: submitted ? "100%" : `${progressPercentage}%` }}></div>

          {(
            [
              { n: 1, label: "Organization Details" },
              { n: 2, label: "Authorized Signatory" },
              { n: 3, label: "Services Required" },
              { n: 4, label: "Digital Marketing" },
              { n: 5, label: "Communication Services" },
              { n: 6, label: "Terms & Conditions" },
              { n: 7, label: "Undertaking" },
            ] as const
          ).map((s) => {
            const isActive = !submitted && currentStep === s.n;
            const isCompleted = submitted || (!isActive && s.n < currentStep);
            return (
              <div
                key={s.n}
                className={`step${isActive ? " active" : ""}${isCompleted ? " completed" : ""}`}
                data-step={s.n}
              >
                <div className="step-circle">{s.n}</div>
                <div className="step-label">{s.label}</div>
              </div>
            );
          })}
        </div>

        {!submitted ? (
          <form id="cafForm" onSubmit={onSubmit}>
            {/* ====================== STEP 1 ====================== */}
            <div className={`form-step${currentStep === 1 ? " active" : ""}`} id="step1">
              <h2 className="form-title">A. Organization Details</h2>

              <div className="note-box">
                <i className="fas fa-info-circle"></i> Version: Feb 2026 | Applicable to Digital Marketing and
                Communication Services
              </div>

              {/* ✅ Applicant Type (Radio) */}
              <div className="form-row">
                <div className="form-group full">
                  <label>Applicant Type *</label>
                  <div className="radio-row">
                    <label className={`radio-pill ${isIndividual ? "selected" : ""}`}>
                      <input
                        type="radio"
                        name="applicantType"
                        value="individual"
                        checked={isIndividual}
                        onChange={() =>
                          setData((p) => ({
                            ...p,
                            applicantType: "individual",
                            // clear company-only fields
                            gstNumber: "",
                            // clear NGO-only
                            ngoRegistrationCert: null,
                          }))
                        }
                      />
                      Individual
                    </label>

                    <label className={`radio-pill ${isCompany ? "selected" : ""}`}>
                      <input
                        type="radio"
                        name="applicantType"
                        value="company"
                        checked={isCompany}
                        onChange={() =>
                          setData((p) => ({
                            ...p,
                            applicantType: "company",
                            ngoRegistrationCert: null,
                          }))
                        }
                      />
                      Company
                    </label>

                    <label className={`radio-pill ${isNGO ? "selected" : ""}`}>
                      <input
                        type="radio"
                        name="applicantType"
                        value="ngo"
                        checked={isNGO}
                        onChange={() =>
                          setData((p) => ({
                            ...p,
                            applicantType: "ngo",
                            gstNumber: "",
                          }))
                        }
                      />
                      NGO
                    </label>
                  </div>
                  <div className="error-message" style={{ display: errors.applicantType ? "block" : "none" }}>
                    {errors.applicantType ?? ""}
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="orgName">Name of Organization *</label>
                  <input
                    type="text"
                    id="orgName"
                    className={`form-control${errors.orgName ? " has-error" : ""}`}
                    value={data.orgName}
                    onChange={(e) => setData((p) => ({ ...p, orgName: e.target.value }))}
                    required
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  />
                  <div className="error-message" style={{ display: errors.orgName ? "block" : "none" }}>
                    {errors.orgName ?? "Organization name is required"}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="orgPAN">
                    PAN {isCompany ? "(Company) *" : isNGO ? "(NGO) *" : "(Optional for Individual)"}
                  </label>
                  <input
                    type="text"
                    id="orgPAN"
                    className={`form-control${errors.orgPAN ? " has-error" : ""}`}
                    value={data.orgPAN}
                    onChange={(e) => setData((p) => ({ ...p, orgPAN: e.target.value }))}
                    required={isCompany || isNGO}
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  />
                  <div className="error-message" style={{ display: errors.orgPAN ? "block" : "none" }}>
                    {errors.orgPAN ?? ""}
                  </div>
                </div>
              </div>

              {/* NGO registration certificate upload (Step 1) */}
              {isNGO ? (
                <div className="form-row">
                  <div className="form-group full">
                    <label>NGO Registration Certificate *</label>
                    <input
                      type="file"
                      className={`form-control${errors.ngoRegistrationCert ? " has-error" : ""}`}
                      accept="image/*,.pdf"
                      onChange={(e) =>
                        setData((p) => ({
                          ...p,
                          ngoRegistrationCert: e.target.files?.[0] ?? null,
                        }))
                      }
                    />
                    <div className="error-message" style={{ display: errors.ngoRegistrationCert ? "block" : "none" }}>
                      {errors.ngoRegistrationCert ?? ""}
                    </div>
                  </div>
                </div>
              ) : null}

              <div className="form-row">
                <div className="form-group full">
                  <label htmlFor="orgAddress">Registered Address (Entity) *</label>
                  <textarea
                    id="orgAddress"
                    className={`form-control${errors.orgAddress ? " has-error" : ""}`}
                    rows={3}
                    value={data.orgAddress}
                    onChange={(e) => setData((p) => ({ ...p, orgAddress: e.target.value }))}
                    required
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  ></textarea>
                  <div className="error-message" style={{ display: errors.orgAddress ? "block" : "none" }}>
                    {errors.orgAddress ?? "Registered address is required"}
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="incorpNo">Incorporation Number</label>
                  <input
                    type="text"
                    id="incorpNo"
                    className="form-control"
                    value={data.incorpNo}
                    onChange={(e) => setData((p) => ({ ...p, incorpNo: e.target.value }))}
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="incorpDate">Incorporation Date</label>
                  <input
                    type="date"
                    id="incorpDate"
                    className="form-control"
                    value={data.incorpDate}
                    onChange={(e) => setData((p) => ({ ...p, incorpDate: e.target.value }))}
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="businessNature">Nature of Business *</label>
                  <input
                    type="text"
                    id="businessNature"
                    className={`form-control${errors.businessNature ? " has-error" : ""}`}
                    value={data.businessNature}
                    onChange={(e) => setData((p) => ({ ...p, businessNature: e.target.value }))}
                    required
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  />
                  <div className="error-message" style={{ display: errors.businessNature ? "block" : "none" }}>
                    {errors.businessNature ?? "Nature of business is required"}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="gstNumber">GST No. {isCompany ? "*" : ""}</label>
                  <input
                    type="text"
                    id="gstNumber"
                    className={`form-control${errors.gstNumber ? " has-error" : ""}`}
                    value={data.gstNumber}
                    onChange={(e) => setData((p) => ({ ...p, gstNumber: e.target.value }))}
                    required={isCompany}
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                    disabled={isIndividual || isNGO}
                    style={{ opacity: isIndividual || isNGO ? 0.7 : 1 }}
                  />
                  <div className="error-message" style={{ display: errors.gstNumber ? "block" : "none" }}>
                    {errors.gstNumber ?? ""}
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group full">
                  <label htmlFor="billingAddress">Billing Address (with Pincode) *</label>
                  <textarea
                    id="billingAddress"
                    className={`form-control${errors.billingAddress ? " has-error" : ""}`}
                    rows={3}
                    value={data.billingAddress}
                    onChange={(e) => setData((p) => ({ ...p, billingAddress: e.target.value }))}
                    required
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  ></textarea>
                  <div className="error-message" style={{ display: errors.billingAddress ? "block" : "none" }}>
                    {errors.billingAddress ?? "Billing address is required"}
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="tanNumber">TAN No. (If applicable)</label>
                  <input
                    type="text"
                    id="tanNumber"
                    className="form-control"
                    value={data.tanNumber}
                    onChange={(e) => setData((p) => ({ ...p, tanNumber: e.target.value }))}
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="orgEmail">Official Email ID *</label>
                  <input
                    type="email"
                    id="orgEmail"
                    className={`form-control${errors.orgEmail ? " has-error" : ""}`}
                    value={data.orgEmail}
                    onChange={(e) => setData((p) => ({ ...p, orgEmail: e.target.value }))}
                    required
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  />
                  <div className="error-message" style={{ display: errors.orgEmail ? "block" : "none" }}>
                    {errors.orgEmail ?? "Valid email is required"}
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="orgWebsite">Website</label>
                  <input
                    type="url"
                    id="orgWebsite"
                    className="form-control"
                    placeholder="https://"
                    value={data.orgWebsite}
                    onChange={(e) => setData((p) => ({ ...p, orgWebsite: e.target.value }))}
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="orgContact">Contact No. *</label>
                  <input
                    type="tel"
                    id="orgContact"
                    className={`form-control${errors.orgContact ? " has-error" : ""}`}
                    value={data.orgContact}
                    onChange={(e) => setData((p) => ({ ...p, orgContact: e.target.value }))}
                    required
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  />
                  <div className="error-message" style={{ display: errors.orgContact ? "block" : "none" }}>
                    {errors.orgContact ?? "Contact number is required"}
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="orgAltContact">Alternate Contact No.</label>
                  <input
                    type="tel"
                    id="orgAltContact"
                    className="form-control"
                    value={data.orgAltContact}
                    onChange={(e) => setData((p) => ({ ...p, orgAltContact: e.target.value }))}
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  />
                </div>
              </div>

              <div
                style={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "0 20px",
                  marginTop: "20px",
                }}
              >
                <button
                  type="button"
                  onClick={() => navigate("/admin/login")}
                  style={{
                    background: "linear-gradient(90deg, #0d6efd, #0b5ed7)",
                    color: "#fff",
                    padding: "12px 22px",
                    borderRadius: "8px",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "16px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  Admin Login <i className="fas fa-arrow-right"></i>
                </button>

                <button type="button" className="btn btn-next" onClick={() => handleNext(2)}>
                  Next <i className="fas fa-arrow-right"></i>
                </button>
              </div>
            </div>

            {/* ====================== STEP 2 ====================== */}
            <div className={`form-step${currentStep === 2 ? " active" : ""}`} id="step2">
              <h2 className="form-title">B. Authorized Signatory Details</h2>

              <div className="note-box">
                <i className="fas fa-info-circle"></i> Please provide details of the authorized signatory for your
                organization.
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="authName">Full Name *</label>
                  <input
                    type="text"
                    id="authName"
                    className={`form-control${errors.authName ? " has-error" : ""}`}
                    value={data.authName}
                    onChange={(e) => setData((p) => ({ ...p, authName: e.target.value }))}
                    required
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  />
                  <div className="error-message" style={{ display: errors.authName ? "block" : "none" }}>
                    {errors.authName ?? "Authorized person name is required"}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="authPAN">PAN {(isCompany || isNGO) ? "*" : "(Not required for Individual)"}</label>
                  <input
                    type="text"
                    id="authPAN"
                    className={`form-control${errors.authPAN ? " has-error" : ""}`}
                    value={data.authPAN}
                    onChange={(e) => setData((p) => ({ ...p, authPAN: e.target.value }))}
                    required={isCompany || isNGO}
                    disabled={isIndividual}
                    style={{ opacity: isIndividual ? 0.7 : 1 }}
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  />
                  <div className="error-message" style={{ display: errors.authPAN ? "block" : "none" }}>
                    {errors.authPAN ?? ""}
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="authDesignation">Designation *</label>
                  <input
                    type="text"
                    id="authDesignation"
                    className={`form-control${errors.authDesignation ? " has-error" : ""}`}
                    value={data.authDesignation}
                    onChange={(e) => setData((p) => ({ ...p, authDesignation: e.target.value }))}
                    required
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  />
                  <div className="error-message" style={{ display: errors.authDesignation ? "block" : "none" }}>
                    {errors.authDesignation ?? "Designation is required"}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="authDOB">Date of Birth *</label>
                  <input
                    type="date"
                    id="authDOB"
                    className={`form-control${errors.authDOB ? " has-error" : ""}`}
                    value={data.authDOB}
                    onChange={(e) => setData((p) => ({ ...p, authDOB: e.target.value }))}
                    required
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  />
                  <div className="error-message" style={{ display: errors.authDOB ? "block" : "none" }}>
                    {errors.authDOB ?? "Date of birth is required"}
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="authMobile">Mobile No. *</label>
                  <input
                    type="tel"
                    id="authMobile"
                    className={`form-control${errors.authMobile ? " has-error" : ""}`}
                    value={data.authMobile}
                    onChange={(e) => setData((p) => ({ ...p, authMobile: e.target.value }))}
                    required
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  />
                  <div className="error-message" style={{ display: errors.authMobile ? "block" : "none" }}>
                    {errors.authMobile ?? "Mobile number is required"}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="authEmail">Email ID *</label>
                  <input
                    type="email"
                    id="authEmail"
                    className={`form-control${errors.authEmail ? " has-error" : ""}`}
                    value={data.authEmail}
                    onChange={(e) => setData((p) => ({ ...p, authEmail: e.target.value }))}
                    required
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  />
                  <div className="error-message" style={{ display: errors.authEmail ? "block" : "none" }}>
                    {errors.authEmail ?? "Valid email is required"}
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="authNationality">Nationality *</label>
                  <input
                    type="text"
                    id="authNationality"
                    className={`form-control${errors.authNationality ? " has-error" : ""}`}
                    value={data.authNationality}
                    onChange={(e) => setData((p) => ({ ...p, authNationality: e.target.value }))}
                    required
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  />
                  <div className="error-message" style={{ display: errors.authNationality ? "block" : "none" }}>
                    {errors.authNationality ?? "Nationality is required"}
                  </div>
                </div>

                <div className="form-group full">
                  <label htmlFor="correspondenceAddress">Correspondence Address *</label>
                  <textarea
                    id="correspondenceAddress"
                    className={`form-control${errors.correspondenceAddress ? " has-error" : ""}`}
                    rows={3}
                    value={data.correspondenceAddress}
                    onChange={(e) => setData((p) => ({ ...p, correspondenceAddress: e.target.value }))}
                    required
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  ></textarea>
                  <div className="error-message" style={{ display: errors.correspondenceAddress ? "block" : "none" }}>
                    {errors.correspondenceAddress ?? "Correspondence address is required"}
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group full">
                  <label>If not Owner/Director/Partner:</label>
                  <div className="checkbox-row">
                    <label className="checkbox-inline">
                      <input
                        type="checkbox"
                        id="authLetter"
                        checked={data.authLetter}
                        onChange={(e) => setData((p) => ({ ...p, authLetter: e.target.checked }))}
                      />
                      Authorization Letter Attached
                    </label>

                    <label className="checkbox-inline">
                      <input
                        type="checkbox"
                        id="idProof"
                        checked={data.idProof}
                        onChange={(e) => setData((p) => ({ ...p, idProof: e.target.checked }))}
                      />
                      ID Proof Attached
                    </label>
                  </div>
                </div>
              </div>

              {/* ✅ Conditional Uploads UI */}
              {(isCompany || isNGO) ? (
                <div className="form-row">
                  <div className="form-group">
                    <label>PAN Card (Front &amp; Back) *</label>
                    <input
                      type="file"
                      className={`form-control${errors.authPanFront || errors.authPanBack ? " has-error" : ""}`}
                      accept="image/*"
                      onChange={(e) =>
                        setData((p) => ({
                          ...p,
                          authPanFront: e.target.files?.[0] ?? null,
                        }))
                      }
                    />
                    <div className="error-message" style={{ display: errors.authPanFront ? "block" : "none" }}>
                      {errors.authPanFront ?? "PAN card front image is required"}
                    </div>

                    <input
                      type="file"
                      className={`form-control${errors.authPanBack ? " has-error" : ""}`}
                      accept="image/*"
                      style={{ marginTop: 10 }}
                      onChange={(e) =>
                        setData((p) => ({
                          ...p,
                          authPanBack: e.target.files?.[0] ?? null,
                        }))
                      }
                    />
                    <div className="error-message" style={{ display: errors.authPanBack ? "block" : "none" }}>
                      {errors.authPanBack ?? "PAN card back image is required"}
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Aadhaar Card (Optional)</label>
                    <input
                      type="file"
                      className="form-control"
                      accept="image/*"
                      onChange={(e) =>
                        setData((p) => ({
                          ...p,
                          authAadhaarFront: e.target.files?.[0] ?? null,
                        }))
                      }
                    />
                    <input
                      type="file"
                      className="form-control"
                      accept="image/*"
                      style={{ marginTop: 10 }}
                      onChange={(e) =>
                        setData((p) => ({
                          ...p,
                          authAadhaarBack: e.target.files?.[0] ?? null,
                        }))
                      }
                    />
                  </div>
                </div>
              ) : (
                <div className="form-row">
                  <div className="form-group">
                    <label>Aadhaar Card (Front &amp; Back) *</label>
                    <input
                      type="file"
                      className={`form-control${errors.authAadhaarFront || errors.authAadhaarBack ? " has-error" : ""}`}
                      accept="image/*"
                      onChange={(e) =>
                        setData((p) => ({
                          ...p,
                          authAadhaarFront: e.target.files?.[0] ?? null,
                        }))
                      }
                    />
                    <div className="error-message" style={{ display: errors.authAadhaarFront ? "block" : "none" }}>
                      {errors.authAadhaarFront ?? "Aadhaar card front image is required"}
                    </div>

                    <input
                      type="file"
                      className={`form-control${errors.authAadhaarBack ? " has-error" : ""}`}
                      accept="image/*"
                      style={{ marginTop: 10 }}
                      onChange={(e) =>
                        setData((p) => ({
                          ...p,
                          authAadhaarBack: e.target.files?.[0] ?? null,
                        }))
                      }
                    />
                    <div className="error-message" style={{ display: errors.authAadhaarBack ? "block" : "none" }}>
                      {errors.authAadhaarBack ?? "Aadhaar card back image is required"}
                    </div>
                  </div>

                  <div className="form-group">
                    <label>PAN Card (Optional)</label>
                    <input
                      type="file"
                      className="form-control"
                      accept="image/*"
                      onChange={(e) =>
                        setData((p) => ({
                          ...p,
                          authPanFront: e.target.files?.[0] ?? null,
                        }))
                      }
                    />
                    <input
                      type="file"
                      className="form-control"
                      accept="image/*"
                      style={{ marginTop: 10 }}
                      onChange={(e) =>
                        setData((p) => ({
                          ...p,
                          authPanBack: e.target.files?.[0] ?? null,
                        }))
                      }
                    />
                  </div>
                </div>
              )}

              <div className="form-navigation">
                <button type="button" className="btn btn-prev" onClick={() => navigateToStep(1)}>
                  <i className="fas fa-arrow-left"></i> Previous
                </button>
                <button type="button" className="btn btn-next" onClick={() => handleNext(3)}>
                  Next <i className="fas fa-arrow-right"></i>
                </button>
              </div>
            </div>

            {/* ====================== STEP 3 ====================== */}
            <div className={`form-step${currentStep === 3 ? " active" : ""}`} id="step3">
              <h2 className="form-title">C. Service Details</h2>

              <div className="note-box">
                <i className="fas fa-info-circle"></i> Tick the services opted (multiple selections allowed). Commercial
                terms (pricing, validity, scope and timelines) shall be as per the final proposal / email / invoice
                shared with the Client.
              </div>

              <h3 className="form-subtitle">Select Services Required:</h3>

              <div className="services-grid">
                {(
                  [
                    { value: "bulk-sms", label: "Bulk SMS", dataService: "sms" },
                    { value: "bulk-whatsapp", label: "Bulk WhatsApp", dataService: "whatsapp" },
                    { value: "rcs-sms", label: "RCS SMS", dataService: "rcs" },
                    { value: "ivr-voice", label: "IVR Voice Calls", dataService: "ivr" },
                    { value: "social-media", label: "Social Media", dataService: "social" },
                    { value: "website-design", label: "Website Design / Development", dataService: "website" },
                    { value: "digital-marketing", label: "Digital Marketing (Meta/Google Ads)", dataService: "digital" },
                    { value: "graphic-design", label: "Graphic Design", dataService: "graphic" },
                    { value: "paper-insert", label: "Paper Insert / Distribution", dataService: "paper" },
                    { value: "seo-gmb", label: "SEO / GMB", dataService: "seo" },
                  ] as const
                ).map((s) => {
                  const checked = data.services.includes(s.value);
                  return (
                    <div
                      key={s.value}
                      className={`service-option${checked ? " selected" : ""}`}
                      data-service={s.dataService}
                      onClick={(e) => {
                        const target = e.target as HTMLElement;
                        if (target instanceof HTMLInputElement && target.type === "checkbox") return;
                        toggleService(s.value);
                      }}
                    >
                      <label>
                        <input
                          type="checkbox"
                          name="service"
                          value={s.value}
                          checked={checked}
                          onChange={() => toggleService(s.value)}
                        />{" "}
                        {s.label}
                      </label>
                    </div>
                  );
                })}
              </div>

              <div
                className="error-message"
                id="serviceError"
                style={{ textAlign: "center", marginTop: 10, display: errors.serviceError ? "block" : "none" }}
              >
                {errors.serviceError ?? "Please select at least one service"}
              </div>

              <div className="form-navigation">
                <button type="button" className="btn btn-prev" onClick={() => navigateToStep(2)}>
                  <i className="fas fa-arrow-left"></i> Previous
                </button>
                <button type="button" className="btn btn-next" onClick={() => handleNext(4)}>
                  Next <i className="fas fa-arrow-right"></i>
                </button>
              </div>
            </div>

            {/* ====================== STEP 4 ====================== */}
            <div className={`form-step${currentStep === 4 ? " active" : ""}`} id="step4">
              <h2 className="form-title">D. Digital Marketing CAF (Meta / Google / SMM / SEO)</h2>

              <div className="note-box">
                <i className="fas fa-info-circle"></i> This section applies to performance marketing and organic
                marketing services (Meta Ads, Google Ads, Social Media Management and SEO).
              </div>

              <h3 className="form-subtitle">1) Client Requirements (Mandatory)</h3>

              <div className="requirements-list">
                <li>Business details and approved brand assets (logo, colors, brand guidelines)</li>
                <li>Website / landing page URL and access for tracking setup (Pixel/GA4/GTM), if applicable</li>
                <li>Meta Business Manager and Ad Account access (Partner/Employee access)</li>
                <li>
                  Google Ads account access, GA4/GSC access (if available) and Google Business Profile access (for
                  Local/Maps)
                </li>
                <li>Verified domain/email and phone number for lead routing (Calls/WhatsApp/CRM)</li>
                <li>Service/product details, offer, location targeting, audience restrictions and negative list (if required)</li>
                <li>Compliance approvals for creatives and copy (claims, pricing, disclaimers, RERA where applicable)</li>
              </div>

              <div className="checkbox-group">
                <input
                  type="checkbox"
                  id="digitalRequirements"
                  checked={data.digitalRequirements}
                  onChange={(e) => setData((p) => ({ ...p, digitalRequirements: e.target.checked }))}
                  required
                />
                <label htmlFor="digitalRequirements">
                  We confirm that we will provide all the above requirements as needed for the digital marketing
                  services.
                </label>
                <div className="error-message" style={{ display: errors.digitalRequirements ? "block" : "none" }}>
                  {errors.digitalRequirements ?? "You must confirm the requirements"}
                </div>
              </div>

              <h3 className="form-subtitle">2) Key Notes (Ads & Results)</h3>

              <div className="requirements-list">
                <li>Ad spend/budget is separate and payable by Client unless explicitly included in writing</li>
                <li>Platform approvals and results depend on policies, competition, audience behavior and market conditions</li>
                <li>Service Provider does not guarantee a fixed number of leads/sales/ROI or specific ranking positions</li>
                <li>Third-party tools (CRM, call tracking, landing pages, automation) if used may have separate costs</li>
              </div>

              <div className="checkbox-group">
                <input
                  type="checkbox"
                  id="digitalNotes"
                  checked={data.digitalNotes}
                  onChange={(e) => setData((p) => ({ ...p, digitalNotes: e.target.checked }))}
                  required
                />
                <label htmlFor="digitalNotes">
                  We acknowledge and accept the key notes regarding ad spend, results and third-party tools.
                </label>
                <div className="error-message" style={{ display: errors.digitalNotes ? "block" : "none" }}>
                  {errors.digitalNotes ?? "You must acknowledge the key notes"}
                </div>
              </div>

              <div className="form-navigation">
                <button type="button" className="btn btn-prev" onClick={() => navigateToStep(3)}>
                  <i className="fas fa-arrow-left"></i> Previous
                </button>
                <button type="button" className="btn btn-next" onClick={() => handleNext(5)}>
                  Next <i className="fas fa-arrow-right"></i>
                </button>
              </div>
            </div>

            {/* ====================== STEP 5 ====================== */}
            <div className={`form-step${currentStep === 5 ? " active" : ""}`} id="step5">
              <h2 className="form-title">E. Bulk SMS / WhatsApp / IVR / RCS CAF (DLT, Templates, Opt-in & Compliance)</h2>

              <div className="note-box">
                <i className="fas fa-info-circle"></i> This section applies to communication services. Requirements are
                stricter due to telecom and platform regulations.
              </div>

              <h3 className="form-subtitle">1) SMS (DLT) Requirements</h3>
              <div className="requirements-list">
                <li>DLT entity registration under the Client's legal entity (as per telecom norms)</li>
                <li>Approved Sender IDs/Headers and message templates registered on DLT before activation</li>
                <li>Client to provide required documents for DLT registration and verification (as applicable)</li>
                <li>Client shall ensure SMS is sent only to consented recipients and as per TRAI/DoT guidelines</li>
              </div>

              <h3 className="form-subtitle">2) WhatsApp Business (Official API) Requirements</h3>
              <div className="requirements-list">
                <li>Meta Business Manager access and business verification documents (if required by Meta)</li>
                <li>Display name and phone number onboarding; WABA setup as per Meta policies</li>
                <li>Template messages require pre-approval; templates must be compliant and non-misleading</li>
                <li>Strict opt-in: Client must maintain proof of user opt-in/consent and share it on request</li>
                <li>Opt-out mechanism: Client must honor STOP/UNSUBSCRIBE requests and update lists accordingly</li>
                <li>Conversation-based billing applies as per WhatsApp pricing policies (charged by Meta/partner)</li>
              </div>

              <h3 className="form-subtitle">3) IVR / Voice Calls Requirements</h3>
              <div className="requirements-list">
                <li>Calling database must be lawful and consent-based; unsolicited calls are prohibited</li>
                <li>Client must follow DND/scrubbing and calling time restrictions as per applicable rules</li>
                <li>Voice script/content must be approved by Client and must be compliant and non-deceptive</li>
                <li>Delivery depends on operator/network; call connect and pickup rates are not guaranteed</li>
              </div>

              <h3 className="form-subtitle">4) RCS Messaging Requirements</h3>
              <div className="requirements-list">
                <li>Brand/agent setup and verification is mandatory (as per RCS platform requirements)</li>
                <li>Cards, carousels, buttons and rich templates are subject to platform approval and device/network availability</li>
                <li>Client must ensure content compliance and consent-based messaging</li>
                <li>Fallback to SMS may occur where RCS is not supported; billing applies accordingly</li>
              </div>

              <h3 className="form-subtitle">5) Opt-in / Consent Undertaking</h3>
              <div className="requirements-list">
                <li>Client confirms that recipient data is collected lawfully and with explicit consent (opt-in)</li>
                <li>Client shall maintain verifiable consent records (date/time/source) and share proof when required</li>
                <li>Client shall immediately remove recipients who opt-out and will not re-add without fresh consent</li>
                <li>Service Provider may suspend services if consent is doubtful or complaints/regulatory notices arise</li>
              </div>

              <div className="checkbox-group">
                <input
                  type="checkbox"
                  id="communicationCompliance"
                  checked={data.communicationCompliance}
                  onChange={(e) => setData((p) => ({ ...p, communicationCompliance: e.target.checked }))}
                  required
                />
                <label htmlFor="communicationCompliance">
                  We confirm that we will comply with all the above requirements for communication services.
                </label>
                <div className="error-message" style={{ display: errors.communicationCompliance ? "block" : "none" }}>
                  {errors.communicationCompliance ?? "You must confirm compliance with communication requirements"}
                </div>
              </div>

              <div className="form-navigation">
                <button type="button" className="btn btn-prev" onClick={() => navigateToStep(4)}>
                  <i className="fas fa-arrow-left"></i> Previous
                </button>
                <button type="button" className="btn btn-next" onClick={() => handleNext(6)}>
                  Next <i className="fas fa-arrow-right"></i>
                </button>
              </div>
            </div>

            {/* ====================== STEP 6 ====================== */}
            <div className={`form-step${currentStep === 6 ? " active" : ""}`} id="step6">
              <h2 className="form-title">Terms & Conditions</h2>

              {/* ✅ FIX: Terms now scrollable (shows FULL content, not only 3 items) */}
              <div className="terms-container terms-scroll">
                <div className="terms-section">
                  <h4>1. Scope of Services</h4>
                  <p>
                    Services will be provided as per the mutually agreed scope in the proposal/email/invoice, including
                    deliverables, timelines, and reporting format. Any change in scope will be treated as additional work
                    and may require revised commercials and timelines.
                  </p>
                </div>

                <div className="terms-section">
                  <h4>2. Payments, Credits & Taxes</h4>
                  <p>
                    Unless otherwise agreed in writing, services are on prepaid or advance payment basis. Payments once
                    received are non-refundable after service initiation, approvals, or account setup. Any prepaid
                    credits (SMS/WhatsApp/Voice/RCS) are valid for the agreed validity period and expire thereafter;
                    unused credits are non-refundable.
                  </p>
                </div>

                <div className="terms-section">
                  <h4>3. Client Responsibilities</h4>
                  <p>
                    Client shall provide accurate business details, documents, logos/brand assets, and timely approvals
                    required for setup and execution. Delays in approvals or non-availability of required inputs may
                    impact delivery timelines and outcomes.
                  </p>
                </div>

                <div className="terms-section">
                  <h4>4. Regulatory & Platform Compliance</h4>
                  <p>
                    Client is solely responsible for ensuring that all content and communication sent through the
                    services complies with applicable laws and regulations, including TRAI/DoT guidelines and platform
                    policies (Meta/Google/WhatsApp).
                  </p>
                </div>

                <div className="terms-section">
                  <h4>5. Delivery, Reporting & Third-Party Dependencies</h4>
                  <p>
                    Delivery of SMS/Voice/RCS/WhatsApp depends on telecom operators, network availability, and
                    third-party platform constraints; delays/outages beyond Service Provider control are not the Service
                    Provider's liability.
                  </p>
                </div>

                <div className="terms-section">
                  <h4>6. Performance Disclaimer (Marketing & Ads)</h4>
                  <p>
                    Service Provider does not guarantee a specific number of leads, sales, revenue, ROI, or ranking
                    outcomes. Results depend on market conditions, audience behavior, offer attractiveness, landing page
                    quality, and platform algorithm/policy changes.
                  </p>
                </div>

                <div className="terms-section">
                  <h4>7. Account Security & Confidentiality</h4>
                  <p>
                    Client is responsible for securing login credentials, API keys, and access tokens; Service Provider
                    is not liable for unauthorized use due to compromised credentials. Both parties shall maintain
                    confidentiality of proprietary or sensitive information shared during the engagement.
                  </p>
                </div>

                <div className="terms-section">
                  <h4>8. Suspension, Termination & Refund Policy</h4>
                  <p>
                    Either party may terminate this arrangement by giving 15 days written notice unless otherwise agreed
                    in writing. No refund shall be provided for unused prepaid credits or partially delivered services
                    after initiation.
                  </p>
                </div>

                <div className="terms-section">
                  <h4>9. Ownership & Data</h4>
                  <p>
                    Client retains ownership of brand assets, content, and recipient data provided by the Client.
                    Service Provider may retain system logs and billing records for compliance, audit, and dispute
                    resolution purposes.
                  </p>
                </div>

                <div className="terms-section">
                  <h4>10. Governing Law & Jurisdiction</h4>
                  <p>
                    This arrangement shall be governed by the laws of India. Any dispute shall be subject to the
                    exclusive jurisdiction of courts located in Mumbai, Maharashtra.
                  </p>
                </div>
              </div>

              <div className="checkbox-group">
                <input
                  type="checkbox"
                  id="termsAgreement"
                  checked={data.termsAgreement}
                  onChange={(e) => setData((p) => ({ ...p, termsAgreement: e.target.checked }))}
                  required
                />
                <label htmlFor="termsAgreement">
                  I have read, understood, and agree to be bound by all the Terms and Conditions stated above.
                </label>
                <div className="error-message" style={{ display: errors.termsAgreement ? "block" : "none" }}>
                  {errors.termsAgreement ?? "You must accept the terms and conditions"}
                </div>
              </div>

              <div className="form-navigation">
                <button type="button" className="btn btn-prev" onClick={() => navigateToStep(5)}>
                  <i className="fas fa-arrow-left"></i> Previous
                </button>
                <button type="button" className="btn btn-next" onClick={() => handleNext(7)}>
                  Next <i className="fas fa-arrow-right"></i>
                </button>
              </div>
            </div>

            {/* ====================== STEP 7 ====================== */}
            <div className={`form-step${currentStep === 7 ? " active" : ""}`} id="step7">
              <h2 className="form-title">Customer Undertaking</h2>

              <div className="note-box">
                <i className="fas fa-info-circle"></i> By signing below, the Client confirms that the information
                provided in this CAF is true and accurate, and accepts all financial and legal responsibilities arising
                from the services.
              </div>

              <div className="signature-container">
                <div className="signature-box">
                  <p>
                    <strong>For the Client (Applicant)</strong>
                  </p>

                  <div className="signature-line" id="applicantSignatureLine">
                    Signature (upload image below)
                  </div>

                  <p style={{ textAlign: "center", marginTop: 5 }}>Signature</p>

                  <input
                    type="text"
                    className={`form-control${errors.applicantName ? " has-error" : ""}`}
                    id="applicantName"
                    placeholder="Enter Applicant Name"
                    value={data.applicantName}
                    onChange={(e) => setData((p) => ({ ...p, applicantName: e.target.value }))}
                    required
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  />
                  <div className="error-message" style={{ display: errors.applicantName ? "block" : "none" }}>
                    {errors.applicantName ?? "Applicant name is required"}
                  </div>

                  <input
                    type="date"
                    className={`form-control${errors.applicantDate ? " has-error" : ""}`}
                    id="applicantDate"
                    style={{ marginTop: 15 }}
                    value={data.applicantDate}
                    onChange={(e) => setData((p) => ({ ...p, applicantDate: e.target.value }))}
                    required
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  />
                  <div className="error-message" style={{ display: errors.applicantDate ? "block" : "none" }}>
                    {errors.applicantDate ?? "Date is required"}
                  </div>

                  <input
                    type="file"
                    className={`form-control${errors.applicantSignatureFile ? " has-error" : ""}`}
                    accept="image/*"
                    style={{ marginTop: 15 }}
                    onChange={(e) =>
                      setData((p) => ({
                        ...p,
                        applicantSignatureFile: e.target.files?.[0] ?? null,
                      }))
                    }
                  />
                  <div className="error-message" style={{ display: errors.applicantSignatureFile ? "block" : "none" }}>
                    {errors.applicantSignatureFile ?? "Applicant signature image is required"}
                  </div>
                </div>

                <div className="signature-box">
                  <p>
                    <strong>For Click Connect Media Pvt. Ltd.</strong>
                  </p>

                  <div className="signature-line sig-center" id="companySignatureLine">
                    {adminSigLoading ? (
                      <span>Loading admin signature...</span>
                    ) : adminSignatureUrl ? (
                      <img
                        src={adminSignatureUrl}
                        alt="Authorized Signature (Admin)"
                        style={{ maxWidth: "100%", maxHeight: 120, objectFit: "contain" }}
                      />
                    ) : (
                      <span>Signature (upload image below)</span>
                    )}
                  </div>

                  <p style={{ textAlign: "center", marginTop: 5 }}>Authorized Signatory</p>

                  <input
                    type="text"
                    className="form-control"
                    id="companySignatory"
                    placeholder="Enter Authorized Signatory Name"
                    value={data.companySignatory}
                    onChange={(e) => setData((p) => ({ ...p, companySignatory: e.target.value }))}
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  />

                  <input
                    type="date"
                    className="form-control"
                    id="companyDate"
                    style={{ marginTop: 15 }}
                    value={data.companyDate}
                    onChange={(e) => setData((p) => ({ ...p, companyDate: e.target.value }))}
                    onFocus={(e) => bumpGroup(e.currentTarget.parentElement, true)}
                    onBlur={(e) => bumpGroup(e.currentTarget.parentElement, false)}
                  />

                  <input
                    type="file"
                    className={`form-control${errors.companySignatureFile ? " has-error" : ""}`}
                    accept="image/*"
                    style={{ marginTop: 15, opacity: adminSignatureUrl ? 0.6 : 1 }}
                    disabled={!!adminSignatureUrl}
                    onChange={(e) =>
                      setData((p) => ({
                        ...p,
                        companySignatureFile: e.target.files?.[0] ?? null,
                      }))
                    }
                  />
                  {adminSignatureUrl ? (
                    <div style={{ fontSize: 12, marginTop: 6, opacity: 0.8 }}>
                      Admin signature auto-loaded. Upload not required.
                    </div>
                  ) : null}

                  <div className="error-message" style={{ display: errors.companySignatureFile ? "block" : "none" }}>
                    {errors.companySignatureFile ?? "Company authorized signatory signature image is required"}
                  </div>
                </div>
              </div>

              <div className="note-box" style={{ marginTop: 30 }}>
                <i className="fas fa-exclamation-triangle"></i> Company Stamp: To be affixed by Click Connect Media upon
                processing
              </div>

              <div className="form-navigation">
                <button type="button" className="btn btn-prev" onClick={() => navigateToStep(6)}>
                  <i className="fas fa-arrow-left"></i> Previous
                </button>
                <button type="submit" className="btn btn-submit" style={{ display: "block" }}>
                  Submit Application <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>
          </form>
        ) : (
          <div className="success-message" id="successMessage" style={{ display: "block" }}>
            <div className="success-icon">
              <i className="fas fa-check-circle"></i>
            </div>
            <h2>Application Submitted Successfully!</h2>
            <p>Thank you for submitting your Customer Application Form to Click Connect Media Pvt. Ltd.</p>
            <p>Our team will review your application and contact you within 2 business days.</p>
            <p style={{ marginTop: 30 }}>
              <button
                type="button"
                className="btn"
                id="newApplication"
                style={{ background: "linear-gradient(to right, #2c3e50, #3498db)", color: "white" }}
                onClick={resetAll}
              >
                <i className="fas fa-plus"></i> Start New Application
              </button>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

