const { Component, mount, xml, useState } = owl;
console.log(owl);
class Root extends Component {
  static template = xml`
 <div class="rounded border align-middle p-3 rounded-4">
            <div class="input-group">
              <input
                type="text"
                class="rounded rounded-4 form-control"
                placeholder="Recipient's username"
                aria-label="Recipient's username"
                aria-describedby="button-addon2"
              />
              <input type="color" class="rounded h-full m-3" />
              <button
                class="rounded rounded-3 btn btn-primary"
                type="button"
                id="button-addon2"
              >
                <i class="bi bi-plus-lg fs-3"></i>
              </button>
            </div>
          </div>

          <ul class="d-flex flex-column mt-5 gap-3 p-0">
           
            <t t-foreach"tasks" t-as="task" t-key="task">
             <li
              class="p-2 d-flex align-items-center justify-content-between border border-2 p2 rounded"
            >
              <div class="form-check form-switch d-flex gap-1">
                <input
                  class="form-check-input"
                  type="checkbox"
                  value=""
                  id="flexCheckDisabled"
                />
                <label class="form-check-label" for="flexCheckDisabled">
                  Disabled checkbox
                </label>
              </div>
              <div>
                <button type="button" class="btn btn-primary">
                  <i class="bi bi-pencil fs-3"></i>
                </button>
                <button type="button" class="btn btn-danger">
                  <i class="bi bi-trash fs-3"></i>
                </button>
                <button type="button" class="btn btn-success">
                  <i class="bi bi-save fs-3"></i>
                </button>
                <button type="button" class="btn btn-warning">
                  <i class="bi bi-pencil fs-3"></i>
                </button>
              </div>
            </li>
            </t>
          </ul>
          
          `;

  setup() {
    this.task = useState([1, 2, 3]);
  }
}
mount(Root, document.getElementById("root"));
