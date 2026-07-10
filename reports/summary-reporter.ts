import type { Reporter, FullConfig, Suite, TestCase, TestResult, FullResult } from '@playwright/test/reporter';

class SummaryReporter implements Reporter {
  private passed = 0;
  private failed = 0;
  private skipped = 0;
  private failedTests: string[] = [];

  onBegin(config: FullConfig, suite: Suite) {
    console.log(`\nЗапуск тестів. Загальна кількість: ${suite.allTests().length}`);
  }

  onTestEnd(test: TestCase, result: TestResult) {
    if (result.status === 'passed') {
      this.passed++;
    } else if (result.status === 'failed' || result.status === 'timedOut') {
      this.failed++;
      this.failedTests.push(test.title);
    } else if (result.status === 'skipped') {
      this.skipped++;
    }
  }

  onEnd(result: FullResult) {
    console.log('\nПідсумок виконання тестів:');
    console.log(`Passed: ${this.passed}`);
    console.log(`Failed: ${this.failed}`);
    console.log(`Skipped: ${this.skipped}`);
    
    if (this.failedTests.length > 0) {
      console.log('\nСписок впавших тестів:');
      this.failedTests.forEach(name => console.log(` - ${name}`));
    }
    
    console.log(`\nЗагальний статус прогону: ${result.status}\n`);
  }
}

export default SummaryReporter;