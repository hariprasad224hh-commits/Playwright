import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
  vus: 20,
  duration: '2m',
  thresholds: {
    http_req_duration: ['p(95)<3000'], // 95% requests under 3s
    http_req_failed: ['rate<0.01'],    // <1% errors
  },
};

export default function () {
  // Step 1: Open login page
  let loginPage = http.get('https://ibpfaui.qa.pepsico.com/login');
  check(loginPage, { 'login page loaded': r => r.status === 200 });

  // Step 2: Submit user ID
  let loginRes = http.post('https://ibpfaui.qa.pepsico.com/api/v1/authn', {
    username: '09450179',
    password: 'Pepsi123!',
  });
  check(loginRes, { 'login success': r => r.status === 200 });

  let sessionToken = loginRes.json('sessionToken');

  // Step 3: Security Question
  let secRes = http.post(
    'https://ibpfaui.qa.pepsico.com/api/v1/authn/factors/security_question/verify',
    { answer: 'Krishna' },
    { headers: { Authorization: `Bearer ${sessionToken}` } }
  );
  check(secRes, { 'security verified': r => r.status === 200 });

  // Step 4: Navigate to home/dashboard
  let homeRes = http.get('https://ibpfaui.qa.pepsico.com/home', {
    headers: { Authorization: `Bearer ${sessionToken}` },
  });
  check(homeRes, { 'home loaded': r => r.status === 200 });

  sleep(1); // simulate user think-time
}
