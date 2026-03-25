import { LightningElement } from 'lwc';

export default class LifecycleDemo extends LightningElement {
    message = 'Initial Message';

    // 1️⃣ Constructor: Called when the component instance is created
    constructor() {
        super();
        console.log('Constructor: Component instance created');
        // ✅ Use this for basic setup (no DOM access)
    }

    // 2️⃣ connectedCallback: Called when the component is inserted into the DOM
    connectedCallback() {
        console.log('connectedCallback: Component added to DOM');
        // ✅ Use this for data initialization, fetching data from Apex, or event listeners
        this.message = 'Component is now connected!';
    }

    // 3️⃣ renderedCallback: Called after the component is rendered in the DOM
    renderedCallback() {
        console.log('renderedCallback: Component rendered');
        // ⚠️ Be careful — this can run multiple times when reactive data changes
    }

    // A method to trigger an intentional error (for demo of errorCallback)
    causeError() {
        console.log('causeError: About to throw an error');
        throw new Error('Something went wrong!');
    }

    // 4️⃣ errorCallback: Handles errors thrown by this component or its children
    errorCallback(error, stack) {
        console.error('errorCallback: Caught an error →', error.message);
        console.error('Stack trace:', stack);
    }

    // 5️⃣ disconnectedCallback: Called when the component is removed from the DOM
    disconnectedCallback() {
        console.log('disconnectedCallback: Component removed from DOM');
        // ✅ Use this for cleanup, removing event listeners, or stopping timers
    }
}
