import { create } from 'zustand';

const useFormStore = create((set, get) => ({
  // Form data
  formData: {
    // Section 1: Header & Client Details
    clientName: '',
    address: '',
    date: new Date().toISOString().split('T')[0],
    motorBrandModel: '',

    // Section 2: Fault Condition – Test Results
    faultDescription: '',
    motorInstallationPhoto: null,

    // Section 3: Solar Section
    cleanPanel: false,
    solarPanelVoltageMotorConnected: '',
    panelVoltageNoMotor: '',
    chargeRegulatorOperation: null, // true/false
    chargeRegulatorReplacementInstalled: null,
    chargeRegulatorReplacementDetails: '',

    // Section 4: Battery System
    batteryType: '',
    batteryVoltage: '',
    batteryLoad: null, // true for Pass, false for Fail
    batteryCondition: '',
    batteriesReplaced: null,

    // Section 5: Motor Section
    antsVisible: null,
    antDeterrentLeft: null,
    testSystem: false,
    lubricateRequired: false,
    testRackingFixings: false,
    replacementRackingRequired: null,
    lengthsRequired: '',
    checkForceMargins: false,
    checkRemoteOperation: false,
    testSafetyDevices: null,
    safetyDevices: [], // Array of selected devices
    safetyDeviceResults: {}, // Device results and replacements
    reprofileMotor: false,
    damageIssuesRepairs: '',
    damagePhotos: [], // Array of up to 2 photos

    // Section 6: Tenancy Section
    propertyTenanted: null,
    tenantsAvailable: null,
    accessGranted: null,
    numberOfSmokeAlarms: 1,

    // Section 7: Smoke Alarm Section
    smokeAlarms: [], // Array of smoke alarm data

    // Section 8: Signature & Completion
    technicianName: '',
    employeeNumber: '',
    dateTime: new Date().toISOString(),
    signature: null,
    location: null,
  },

  // Form state
  currentSection: 1,
  completedSections: [],
  errors: {},

  // Actions
  updateFormData: (field, value) => {
    set((state) => ({
      formData: {
        ...state.formData,
        [field]: value
      }
    }));
  },

  updateSmokeAlarm: (index, field, value) => {
    set((state) => {
      const newSmokeAlarms = [...state.formData.smokeAlarms];
      if (!newSmokeAlarms[index]) {
        newSmokeAlarms[index] = {
          location: '',
          replacementDate: new Date().toISOString().split('T')[0],
          working: null,
          photo: null,
          replacementNeeded: null,
          complianceConfirmed: null,
        };
      }
      newSmokeAlarms[index] = {
        ...newSmokeAlarms[index],
        [field]: value
      };
      
      return {
        formData: {
          ...state.formData,
          smokeAlarms: newSmokeAlarms
        }
      };
    });
  },

  updateSafetyDeviceResult: (device, field, value) => {
    set((state) => ({
      formData: {
        ...state.formData,
        safetyDeviceResults: {
          ...state.formData.safetyDeviceResults,
          [device]: {
            ...state.formData.safetyDeviceResults[device],
            [field]: value
          }
        }
      }
    }));
  },

  setCurrentSection: (section) => {
    set({ currentSection: section });
  },

  markSectionComplete: (section) => {
    set((state) => ({
      completedSections: [...new Set([...state.completedSections, section])]
    }));
  },

  setError: (field, error) => {
    set((state) => ({
      errors: {
        ...state.errors,
        [field]: error
      }
    }));
  },

  clearError: (field) => {
    set((state) => {
      const newErrors = { ...state.errors };
      delete newErrors[field];
      return { errors: newErrors };
    });
  },

  validateSection: (section) => {
    const { formData } = get();
    const errors = {};

    switch (section) {
      case 1:
        if (!formData.clientName.trim()) errors.clientName = 'Client name is required';
        if (!formData.address.trim()) errors.address = 'Address is required';
        if (!formData.motorBrandModel.trim()) errors.motorBrandModel = 'Motor brand and model is required';
        break;
      case 2:
        if (!formData.faultDescription.trim()) errors.faultDescription = 'Fault description is required';
        if (!formData.motorInstallationPhoto) errors.motorInstallationPhoto = 'Motor installation photo is required';
        break;
      case 8:
        if (!formData.technicianName.trim()) errors.technicianName = 'Technician name is required';
        if (!formData.employeeNumber.trim()) errors.employeeNumber = 'Employee number is required';
        if (!formData.signature) errors.signature = 'Signature is required';
        break;
    }

    set({ errors });
    return Object.keys(errors).length === 0;
  },

  resetForm: () => {
    set({
      formData: {
        clientName: '',
        address: '',
        date: new Date().toISOString().split('T')[0],
        motorBrandModel: '',
        faultDescription: '',
        motorInstallationPhoto: null,
        cleanPanel: false,
        solarPanelVoltageMotorConnected: '',
        panelVoltageNoMotor: '',
        chargeRegulatorOperation: null,
        chargeRegulatorReplacementInstalled: null,
        chargeRegulatorReplacementDetails: '',
        batteryType: '',
        batteryVoltage: '',
        batteryLoad: null,
        batteryCondition: '',
        batteriesReplaced: null,
        antsVisible: null,
        antDeterrentLeft: null,
        testSystem: false,
        lubricateRequired: false,
        testRackingFixings: false,
        replacementRackingRequired: null,
        lengthsRequired: '',
        checkForceMargins: false,
        checkRemoteOperation: false,
        testSafetyDevices: null,
        safetyDevices: [],
        safetyDeviceResults: {},
        reprofileMotor: false,
        damageIssuesRepairs: '',
        damagePhotos: [],
        propertyTenanted: null,
        tenantsAvailable: null,
        accessGranted: null,
        numberOfSmokeAlarms: 1,
        smokeAlarms: [],
        technicianName: '',
        employeeNumber: '',
        dateTime: new Date().toISOString(),
        signature: null,
        location: null,
      },
      currentSection: 1,
      completedSections: [],
      errors: {}
    });
  }
}));

export default useFormStore;