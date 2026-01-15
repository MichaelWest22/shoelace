import '../../../dist/shoelace.js';
import { expect, fixture, html } from '@open-wc/testing';
import type SlRadio from './radio.js';
import type SlRadioGroup from '../radio-group/radio-group.js';

describe('<sl-radio>', () => {
  it('should not get checked when disabled', async () => {
    const radioGroup = await fixture<SlRadioGroup>(html`
      <sl-radio-group value="1">
        <sl-radio id="radio-1" value="1"></sl-radio>
        <sl-radio id="radio-2" value="2" disabled></sl-radio>
      </sl-radio-group>
    `);
    const radio1 = radioGroup.querySelector<SlRadio>('#radio-1')!;
    const radio2 = radioGroup.querySelector<SlRadio>('#radio-2')!;

    radio2.click();
    await Promise.all([radio1.updateComplete, radio2.updateComplete]);

    expect(radio1.checked).to.be.true;
    expect(radio2.checked).to.be.false;
  });

  it('should focus the radio when focus() is called', async () => {
    const radio = await fixture<SlRadio>(html` <sl-radio></sl-radio> `);

    radio.focus();
    await radio.updateComplete;

    // The radio host element itself is focused (not an internal element)
    expect(document.activeElement).to.equal(radio);
  });

  it('should blur the radio when blur() is called', async () => {
    const radio = await fixture<SlRadio>(html` <sl-radio></sl-radio> `);

    radio.focus();
    await radio.updateComplete;

    radio.blur();
    await radio.updateComplete;

    // After blur, activeElement should not be the radio
    expect(document.activeElement).to.not.equal(radio);
  });

  it('should focus the radio when focus() is called before it is done initializing', () => {
    const radio = document.createElement('sl-radio');

    // Call focus before appending to DOM / initializing
    radio.focus();

    // Should not throw an error
    document.body.appendChild(radio);
    document.body.removeChild(radio);
  });

  it('should blur the radio when blur() is called before it is done initializing', () => {
    const radio = document.createElement('sl-radio');

    // Call blur before appending to DOM / initializing
    radio.blur();

    // Should not throw an error
    document.body.appendChild(radio);
    document.body.removeChild(radio);
  });
});
