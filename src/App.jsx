import Section from './components/Section.jsx';
import YourFirstComponent from './components/YourFirstComponent.jsx';
import ImportingAndExportingComponents from './components/ImportingAndExportingComponents.jsx';
import WritingMarkupWithJSX from './components/WritingMarkupWithJSX.jsx';
import JavaScriptInJSXWithCurlyBraces from './components/JavaScriptInJSXWithCurlyBraces.jsx';
import PassingPropsToAComponent from './components/PassingPropsToAComponent.jsx';
import ConditionalRendering from './components/ConditionalRendering.jsx';
import RenderingLists from './components/RenderingLists.jsx';
import KeepingComponentsPure from './components/KeepingComponentsPure.jsx';
import YourUIAsATree from './components/YourUIAsATree.jsx';

const App = () => {
  return (
    <div
      style={{
        margin: '0 auto',
        padding: 16,
        fontFamily: 'sans-serif',
        backgroundColor: '#6ed340',
      }}
    >
      <h1 style={{textAlign: 'center'}}>Describing the UI</h1>

      <Section title="1. Your First Component">
        <YourFirstComponent />
      </Section>

      <Section title="2. Importing and Exporting Components">
        <ImportingAndExportingComponents />
      </Section>

      <Section title="3. Writing Markup with JSX">
        <WritingMarkupWithJSX />
      </Section>

      <Section title="4. JavaScript in JSX with Curly Braces">
        <JavaScriptInJSXWithCurlyBraces />
      </Section>

      <Section title="5. Passing Props to a Component">
        <PassingPropsToAComponent />
      </Section>

      <Section title="6. Conditional Rendering">
        <ConditionalRendering />
      </Section>

      <Section title="7. Rendering Lists">
        <RenderingLists />
      </Section>

      <Section title="8. Keeping Components Pure">
        <KeepingComponentsPure />
      </Section>

      <Section title="9. Your UI as a Tree">
        <YourUIAsATree />
      </Section>
    </div>
  );
};

export default App;
