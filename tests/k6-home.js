import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
  vus: 5,          // 5 virtual users
  duration: '10s', // run for 10 seconds
};

export default function () {
  const res = http.get('https://ibpfaui.qa.pepsico.com');
  
  check(res, {
    'status is 200': (r) => r.status === 200,
    'body contains Example Domain': (r) => r.body.includes('Login'),
  });
  sleep(1);
}
