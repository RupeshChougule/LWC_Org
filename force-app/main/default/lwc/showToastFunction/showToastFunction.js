import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class ShowToastFunction extends LightningElement {
   // Example: this.showToast({ title: 'Saved', message: 'Record saved', variant: 'success' });
   handleClick() {
      this.showToast({ title: 'Toast message', message: 'Successfully Displayed', variant: 'success' });
   }

   /**
    * Show a Lightning toast.
    * @param {Object} options
    * @param {string} options.title
    * @param {string} options.message
    * @param {string} [options.variant] - 'info'|'success'|'warning'|'error'
    * @param {string} [options.mode] - 'dismissable'|'pester'|'sticky'
    */
   showToast({ title = '', message = '', variant = 'info', mode = 'dismissable' } = {}) {
      const evt = new ShowToastEvent({
         title,
         message,
         variant,
         mode
      });
      this.dispatchEvent(evt);
   }
}