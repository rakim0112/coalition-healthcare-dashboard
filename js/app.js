'use strict';

const API_URL = 'https://fedskillstest.coalitiontechnologies.workers.dev';
const API_USERNAME = 'coalition';
const API_PASSWORD = 'skills-test';

let bloodPressureChart = null;

document.addEventListener('DOMContentLoaded', loadJessicaTaylor);

async function loadJessicaTaylor() {
  try {
    const patients = await requestPatients();
    const jessica = patients.find((patient) => patient.name === 'Jessica Taylor');

    if (!jessica) {
      throw new Error('Jessica Taylor was not found in the API response.');
    }

    renderJessica(jessica);
  } catch (error) {
    console.error(error);
    showStatus('The patient API could not be loaded. Check your internet connection and run the project from a local web server.');
  }
}

async function requestPatients() {
  const credentials = btoa(`${API_USERNAME}:${API_PASSWORD}`);

  const response = await fetch(API_URL, {
    method: 'GET',
    headers: {
      Authorization: `Basic ${credentials}`,
      Accept: 'application/json'
    }
  });

  if (!response.ok) {
    throw new Error(`Patient API request failed with HTTP ${response.status}.`);
  }

  return response.json();
}

function renderJessica(patient) {
  setImage('#profile-image', patient.profile_picture, `${patient.name} profile photo`);
  setImage('#sidebar-jessica-image', patient.profile_picture, '');
  setText('#patient-name', patient.name);
  setText('#date-of-birth', patient.date_of_birth);
  setText('#gender', patient.gender);
  setText('#phone-number', patient.phone_number);
  setText('#emergency-contact', patient.emergency_contact);
  setText('#insurance-type', patient.insurance_type);

  renderLatestVitals(patient.diagnosis_history);
  renderDiagnosticList(patient.diagnostic_list);
  renderLabResults(patient.lab_results);
  renderBloodPressureChart(patient.diagnosis_history);
}

function renderLatestVitals(history) {
  const latest = history?.[0];

  if (!latest) {
    return;
  }

  setText('#systolic-value', latest.blood_pressure?.systolic?.value ?? '—');
  setText('#systolic-level', formatLevel(latest.blood_pressure?.systolic?.levels));
  setText('#diastolic-value', latest.blood_pressure?.diastolic?.value ?? '—');
  setText('#diastolic-level', formatLevel(latest.blood_pressure?.diastolic?.levels));

  setText('#respiratory-value', latest.respiratory_rate?.value ?? '—');
  setText('#respiratory-level', latest.respiratory_rate?.levels ?? '—');

  setText('#temperature-value', latest.temperature?.value ?? '—');
  setText('#temperature-level', latest.temperature?.levels ?? '—');

  setText('#heart-rate-value', latest.heart_rate?.value ?? '—');
  setText('#heart-rate-level', formatLevel(latest.heart_rate?.levels));
}

function renderDiagnosticList(items = []) {
  const body = document.querySelector('#diagnostic-table-body');
  body.replaceChildren();

  if (!items.length) {
    body.innerHTML = '<tr><td colspan="3">No diagnosis records are available.</td></tr>';
    return;
  }

  items.forEach((item) => {
    const row = document.createElement('tr');

    [item.name, item.description, item.status].forEach((value) => {
      const cell = document.createElement('td');
      cell.textContent = value || '—';
      row.appendChild(cell);
    });

    body.appendChild(row);
  });
}

function renderLabResults(results = []) {
  const list = document.querySelector('#lab-results');
  list.replaceChildren();

  if (!results.length) {
    list.innerHTML = '<li>No lab results are available.</li>';
    return;
  }

  results.forEach((result) => {
    const item = document.createElement('li');
    const label = document.createElement('span');
    const button = document.createElement('button');

    label.textContent = result;
    button.type = 'button';
    button.textContent = '⇩';
    button.setAttribute('aria-label', `Download ${result}`);

    item.append(label, button);
    list.appendChild(item);
  });
}

function renderBloodPressureChart(history = []) {
  if (typeof Chart === 'undefined') {
    showStatus('Chart.js could not be loaded.');
    return;
  }

  const sixMonths = history.slice(0, 6).reverse();
  const labels = sixMonths.map((entry) => `${entry.month.slice(0, 3)}, ${entry.year}`);
  const systolicValues = sixMonths.map((entry) => entry.blood_pressure?.systolic?.value ?? null);
  const diastolicValues = sixMonths.map((entry) => entry.blood_pressure?.diastolic?.value ?? null);

  const canvas = document.querySelector('#blood-pressure-chart');
  const context = canvas.getContext('2d');

  if (bloodPressureChart) {
    bloodPressureChart.destroy();
  }

  bloodPressureChart = new Chart(context, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Systolic',
          data: systolicValues,
          borderColor: '#e66fd2',
          backgroundColor: '#e66fd2',
          borderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 6,
          pointBorderWidth: 0,
          tension: 0.45
        },
        {
          label: 'Diastolic',
          data: diastolicValues,
          borderColor: '#7e6cab',
          backgroundColor: '#7e6cab',
          borderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 6,
          pointBorderWidth: 0,
          tension: 0.45
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false
      },
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: '#072635',
          padding: 10
        }
      },
      scales: {
        x: {
          border: {
            display: false
          },
          grid: {
            display: false
          },
          ticks: {
            color: '#52616b',
            font: {
              family: 'Manrope',
              size: 11
            },
            maxRotation: 0
          }
        },
        y: {
          min: 60,
          max: 180,
          ticks: {
            stepSize: 20,
            color: '#52616b',
            font: {
              family: 'Manrope',
              size: 11
            }
          },
          border: {
            display: false
          },
          grid: {
            color: 'rgba(7, 38, 53, 0.13)'
          }
        }
      }
    }
  });
}

function formatLevel(level) {
  if (!level) {
    return '—';
  }

  if (level.includes('Higher')) {
    return `▴ ${level}`;
  }

  if (level.includes('Lower')) {
    return `▾ ${level}`;
  }

  return level;
}

function setText(selector, value) {
  const element = document.querySelector(selector);
  element.textContent = value || '—';
}

function setImage(selector, source, altText) {
  const image = document.querySelector(selector);
  image.src = source || '';
  image.alt = altText;
}

function showStatus(message) {
  const status = document.querySelector('#status-message');
  status.textContent = message;
  status.classList.add('show');

  window.setTimeout(() => {
    status.classList.remove('show');
  }, 7000);
}
