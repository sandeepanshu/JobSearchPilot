export const formMappings = {
  linkedin: {
    fullName: "input[name='name'], input[id*='name']",
    email: "input[name='email'], input[id*='email']",
    phone: "input[name='phone'], input[id*='phone']",
    resume: "textarea[name*='resume'], input[type='file'][name*='resume']"
  },
  indeed: {
    fullName: "input[name='applicant.name'], input[id*='name']",
    email: "input[name='applicant.email'], input[id*='email']",
    phone: "input[name='applicant.phone'], input[id*='phone']",
    resume: "input[type='file'][name*='resume']"
  },
  naukri: {
    fullName: "input[name='fullName'], input[id*='fullName']",
    email: "input[name='email'], input[id*='email']",
    phone: "input[name='mobile'], input[id*='mobile']",
    resume: "input[type='file'][name*='resume']"
  }
};
