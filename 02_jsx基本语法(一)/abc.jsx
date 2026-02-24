class App extends React.Component {
  constructor() {
    super()
    this.state = {
      counter: 0
    }
    this.increment = this.increment.bind(this)
  }

  increment() {
    this.setState({
      counter: this.state.counter + 1
    })
  }

  render() {
    const { counter } = this.state

    return (
      <div>
        {/*jsx注释*/}
        {/* ctrl+/ 在jsx文件中管用 */}
        {/* <h2>{counter}</h2> */}
        <button onClick={this.increment}>+</button>
      </div>
    )
  }
}