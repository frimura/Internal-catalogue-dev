/*
 * Centi Store 58 mm click-to-print sender.
 * app.js calls Centi58Print.enqueue(order, connection) from its existing
 * Invoice/Nota print button. The PC extension receives the queued order and
 * the Native Messaging host prints it through the installed Windows driver.
 */
(function installCenti58Print(global) {
  'use strict';

  let submitting = false;

  function makeJobId() {
    if (global.crypto && typeof global.crypto.randomUUID === 'function') {
      return global.crypto.randomUUID();
    }
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, char => {
      const random = Math.random() * 16 | 0;
      return (char === 'x' ? random : (random & 3 | 8)).toString(16);
    });
  }

  async function enqueue(order, connection) {
    if (submitting) throw new Error('A receipt is already being sent.');
    if (!connection || !connection.endpoint || !connection.publishableKey) {
      throw new Error('Print queue connection is not configured.');
    }
    if (!connection.pin) throw new Error('Enter the order print PIN in website settings.');
    if (!order || !Array.isArray(order.items) || order.items.length === 0) {
      throw new Error('There are no items to print.');
    }

    submitting = true;
    try {
      const jobId = makeJobId();
      const response = await fetch(connection.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': connection.publishableKey,
          'Authorization': `Bearer ${connection.publishableKey}`
        },
        body: JSON.stringify({
          action: 'enqueue',
          pin: connection.pin,
          jobId,
          order
        })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) {
        throw new Error(result.error || `Could not queue print job (${response.status}).`);
      }
      global.dispatchEvent(new CustomEvent('centi:print-queued', {
        detail: { jobId: result.jobId || jobId, order }
      }));
      return { ok: true, jobId: result.jobId || jobId };
    } finally {
      submitting = false;
    }
  }

  global.Centi58Print = Object.freeze({ enqueue });
})(window);
