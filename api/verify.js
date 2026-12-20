// Vercel serverless function — automatic source verification for OpenHelix tokens.
//
// Providers, tried in order:
//   1. Etherscan API v2  (needs ETHERSCAN_API_KEY; gives the green "Verified" tick on
//      BscScan / Etherscan / BaseScan / Arbiscan / Optimism / PolygonScan / Snowscan).
//      NOTE: Etherscan's FREE plan does not cover BNB Chain (56, 97), Base, Optimism or
//      Avalanche. On those chains a free key fails and we fall back to Sourcify.
//      Etherscan "Lite" (paid) unlocks all of them — no code change needed.
//   2. Sourcify v2       (free, no key). Public, independent verification that
//      Blockscout, Routescan/Snowtrace and many wallets read.
//
// Set ETHERSCAN_API_KEY in Vercel: Project -> Settings -> Environment Variables (optional).
//
// API (POST JSON):
//   { mode:"submit", chainid, address, txHash? }        -> { ok, provider, id } | { ok, provider, already:true } | { ok:false, error }
//   { mode:"status", provider, id }                       -> { status:"pending" } | { ok:true, provider, match } | { ok:false, error }
// GET -> health/config info.
//
// Limits: each visitor gets a fixed number of requests in ten minutes. If the deployment transaction
// was not sent, the contract's own code is compared first, so the paid key is never used for a
// made-up address.
//
// Safety: before submitting, the deploy transaction is read from the chain and must start
// with the OpenHelix token bytecode, so this endpoint only verifies genuine OpenHelix tokens.
// Constructor arguments are derived from that transaction, never trusted from the client.

import { createHash } from "node:crypto";

const STD_INPUT = {"language":"Solidity","sources":{"OpenHelixToken.sol":{"content":"// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport {ERC20} from \"@openzeppelin/contracts/token/ERC20/ERC20.sol\";\n\n/// @title OpenHelix standard token\n/// @notice Fixed-supply ERC-20 with optional owner minting and optional holder burning.\n///         Settings are chosen at deploy time and cannot be changed afterwards.\n///         Renouncing ownership permanently disables minting.\ncontract OpenHelixToken is ERC20 {\n    uint8 private _tokenDecimals;\n    bool public mintable;\n    bool public burnable;\n    address public owner;\n\n    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);\n\n    error NotOwner();\n    error MintingDisabled();\n    error BurningDisabled();\n    error ZeroAddress();\n\n    modifier onlyOwner() {\n        if (msg.sender != owner) revert NotOwner();\n        _;\n    }\n\n    constructor(\n        string memory name_,\n        string memory symbol_,\n        uint8 decimals_,\n        uint256 initialSupply,\n        address recipient,\n        bool mintable_,\n        bool burnable_\n    ) ERC20(name_, symbol_) {\n        if (recipient == address(0)) revert ZeroAddress();\n        _tokenDecimals = decimals_;\n        mintable = mintable_;\n        burnable = burnable_;\n        if (mintable_) {\n            owner = recipient;\n            emit OwnershipTransferred(address(0), recipient);\n        }\n        _mint(recipient, initialSupply);\n    }\n\n    function decimals() public view override returns (uint8) {\n        return _tokenDecimals;\n    }\n\n    function mint(address to, uint256 amount) external onlyOwner {\n        if (!mintable) revert MintingDisabled();\n        _mint(to, amount);\n    }\n\n    function burn(uint256 amount) external {\n        if (!burnable) revert BurningDisabled();\n        _burn(msg.sender, amount);\n    }\n\n    function burnFrom(address account, uint256 amount) external {\n        if (!burnable) revert BurningDisabled();\n        _spendAllowance(account, msg.sender, amount);\n        _burn(account, amount);\n    }\n\n    function transferOwnership(address newOwner) external onlyOwner {\n        if (newOwner == address(0)) revert ZeroAddress();\n        emit OwnershipTransferred(owner, newOwner);\n        owner = newOwner;\n    }\n\n    function renounceOwnership() external onlyOwner {\n        emit OwnershipTransferred(owner, address(0));\n        owner = address(0);\n    }\n}\n"},"@openzeppelin/contracts/token/ERC20/ERC20.sol":{"content":"// SPDX-License-Identifier: MIT\n// OpenZeppelin Contracts (last updated v5.0.0) (token/ERC20/ERC20.sol)\n\npragma solidity ^0.8.20;\n\nimport {IERC20} from \"./IERC20.sol\";\nimport {IERC20Metadata} from \"./extensions/IERC20Metadata.sol\";\nimport {Context} from \"../../utils/Context.sol\";\nimport {IERC20Errors} from \"../../interfaces/draft-IERC6093.sol\";\n\n/**\n * @dev Implementation of the {IERC20} interface.\n *\n * This implementation is agnostic to the way tokens are created. This means\n * that a supply mechanism has to be added in a derived contract using {_mint}.\n *\n * TIP: For a detailed writeup see our guide\n * https://forum.openzeppelin.com/t/how-to-implement-erc20-supply-mechanisms/226[How\n * to implement supply mechanisms].\n *\n * The default value of {decimals} is 18. To change this, you should override\n * this function so it returns a different value.\n *\n * We have followed general OpenZeppelin Contracts guidelines: functions revert\n * instead returning `false` on failure. This behavior is nonetheless\n * conventional and does not conflict with the expectations of ERC20\n * applications.\n *\n * Additionally, an {Approval} event is emitted on calls to {transferFrom}.\n * This allows applications to reconstruct the allowance for all accounts just\n * by listening to said events. Other implementations of the EIP may not emit\n * these events, as it isn't required by the specification.\n */\nabstract contract ERC20 is Context, IERC20, IERC20Metadata, IERC20Errors {\n    mapping(address account => uint256) private _balances;\n\n    mapping(address account => mapping(address spender => uint256)) private _allowances;\n\n    uint256 private _totalSupply;\n\n    string private _name;\n    string private _symbol;\n\n    /**\n     * @dev Sets the values for {name} and {symbol}.\n     *\n     * All two of these values are immutable: they can only be set once during\n     * construction.\n     */\n    constructor(string memory name_, string memory symbol_) {\n        _name = name_;\n        _symbol = symbol_;\n    }\n\n    /**\n     * @dev Returns the name of the token.\n     */\n    function name() public view virtual returns (string memory) {\n        return _name;\n    }\n\n    /**\n     * @dev Returns the symbol of the token, usually a shorter version of the\n     * name.\n     */\n    function symbol() public view virtual returns (string memory) {\n        return _symbol;\n    }\n\n    /**\n     * @dev Returns the number of decimals used to get its user representation.\n     * For example, if `decimals` equals `2`, a balance of `505` tokens should\n     * be displayed to a user as `5.05` (`505 / 10 ** 2`).\n     *\n     * Tokens usually opt for a value of 18, imitating the relationship between\n     * Ether and Wei. This is the default value returned by this function, unless\n     * it's overridden.\n     *\n     * NOTE: This information is only used for _display_ purposes: it in\n     * no way affects any of the arithmetic of the contract, including\n     * {IERC20-balanceOf} and {IERC20-transfer}.\n     */\n    function decimals() public view virtual returns (uint8) {\n        return 18;\n    }\n\n    /**\n     * @dev See {IERC20-totalSupply}.\n     */\n    function totalSupply() public view virtual returns (uint256) {\n        return _totalSupply;\n    }\n\n    /**\n     * @dev See {IERC20-balanceOf}.\n     */\n    function balanceOf(address account) public view virtual returns (uint256) {\n        return _balances[account];\n    }\n\n    /**\n     * @dev See {IERC20-transfer}.\n     *\n     * Requirements:\n     *\n     * - `to` cannot be the zero address.\n     * - the caller must have a balance of at least `value`.\n     */\n    function transfer(address to, uint256 value) public virtual returns (bool) {\n        address owner = _msgSender();\n        _transfer(owner, to, value);\n        return true;\n    }\n\n    /**\n     * @dev See {IERC20-allowance}.\n     */\n    function allowance(address owner, address spender) public view virtual returns (uint256) {\n        return _allowances[owner][spender];\n    }\n\n    /**\n     * @dev See {IERC20-approve}.\n     *\n     * NOTE: If `value` is the maximum `uint256`, the allowance is not updated on\n     * `transferFrom`. This is semantically equivalent to an infinite approval.\n     *\n     * Requirements:\n     *\n     * - `spender` cannot be the zero address.\n     */\n    function approve(address spender, uint256 value) public virtual returns (bool) {\n        address owner = _msgSender();\n        _approve(owner, spender, value);\n        return true;\n    }\n\n    /**\n     * @dev See {IERC20-transferFrom}.\n     *\n     * Emits an {Approval} event indicating the updated allowance. This is not\n     * required by the EIP. See the note at the beginning of {ERC20}.\n     *\n     * NOTE: Does not update the allowance if the current allowance\n     * is the maximum `uint256`.\n     *\n     * Requirements:\n     *\n     * - `from` and `to` cannot be the zero address.\n     * - `from` must have a balance of at least `value`.\n     * - the caller must have allowance for ``from``'s tokens of at least\n     * `value`.\n     */\n    function transferFrom(address from, address to, uint256 value) public virtual returns (bool) {\n        address spender = _msgSender();\n        _spendAllowance(from, spender, value);\n        _transfer(from, to, value);\n        return true;\n    }\n\n    /**\n     * @dev Moves a `value` amount of tokens from `from` to `to`.\n     *\n     * This internal function is equivalent to {transfer}, and can be used to\n     * e.g. implement automatic token fees, slashing mechanisms, etc.\n     *\n     * Emits a {Transfer} event.\n     *\n     * NOTE: This function is not virtual, {_update} should be overridden instead.\n     */\n    function _transfer(address from, address to, uint256 value) internal {\n        if (from == address(0)) {\n            revert ERC20InvalidSender(address(0));\n        }\n        if (to == address(0)) {\n            revert ERC20InvalidReceiver(address(0));\n        }\n        _update(from, to, value);\n    }\n\n    /**\n     * @dev Transfers a `value` amount of tokens from `from` to `to`, or alternatively mints (or burns) if `from`\n     * (or `to`) is the zero address. All customizations to transfers, mints, and burns should be done by overriding\n     * this function.\n     *\n     * Emits a {Transfer} event.\n     */\n    function _update(address from, address to, uint256 value) internal virtual {\n        if (from == address(0)) {\n            // Overflow check required: The rest of the code assumes that totalSupply never overflows\n            _totalSupply += value;\n        } else {\n            uint256 fromBalance = _balances[from];\n            if (fromBalance < value) {\n                revert ERC20InsufficientBalance(from, fromBalance, value);\n            }\n            unchecked {\n                // Overflow not possible: value <= fromBalance <= totalSupply.\n                _balances[from] = fromBalance - value;\n            }\n        }\n\n        if (to == address(0)) {\n            unchecked {\n                // Overflow not possible: value <= totalSupply or value <= fromBalance <= totalSupply.\n                _totalSupply -= value;\n            }\n        } else {\n            unchecked {\n                // Overflow not possible: balance + value is at most totalSupply, which we know fits into a uint256.\n                _balances[to] += value;\n            }\n        }\n\n        emit Transfer(from, to, value);\n    }\n\n    /**\n     * @dev Creates a `value` amount of tokens and assigns them to `account`, by transferring it from address(0).\n     * Relies on the `_update` mechanism\n     *\n     * Emits a {Transfer} event with `from` set to the zero address.\n     *\n     * NOTE: This function is not virtual, {_update} should be overridden instead.\n     */\n    function _mint(address account, uint256 value) internal {\n        if (account == address(0)) {\n            revert ERC20InvalidReceiver(address(0));\n        }\n        _update(address(0), account, value);\n    }\n\n    /**\n     * @dev Destroys a `value` amount of tokens from `account`, lowering the total supply.\n     * Relies on the `_update` mechanism.\n     *\n     * Emits a {Transfer} event with `to` set to the zero address.\n     *\n     * NOTE: This function is not virtual, {_update} should be overridden instead\n     */\n    function _burn(address account, uint256 value) internal {\n        if (account == address(0)) {\n            revert ERC20InvalidSender(address(0));\n        }\n        _update(account, address(0), value);\n    }\n\n    /**\n     * @dev Sets `value` as the allowance of `spender` over the `owner` s tokens.\n     *\n     * This internal function is equivalent to `approve`, and can be used to\n     * e.g. set automatic allowances for certain subsystems, etc.\n     *\n     * Emits an {Approval} event.\n     *\n     * Requirements:\n     *\n     * - `owner` cannot be the zero address.\n     * - `spender` cannot be the zero address.\n     *\n     * Overrides to this logic should be done to the variant with an additional `bool emitEvent` argument.\n     */\n    function _approve(address owner, address spender, uint256 value) internal {\n        _approve(owner, spender, value, true);\n    }\n\n    /**\n     * @dev Variant of {_approve} with an optional flag to enable or disable the {Approval} event.\n     *\n     * By default (when calling {_approve}) the flag is set to true. On the other hand, approval changes made by\n     * `_spendAllowance` during the `transferFrom` operation set the flag to false. This saves gas by not emitting any\n     * `Approval` event during `transferFrom` operations.\n     *\n     * Anyone who wishes to continue emitting `Approval` events on the`transferFrom` operation can force the flag to\n     * true using the following override:\n     * ```\n     * function _approve(address owner, address spender, uint256 value, bool) internal virtual override {\n     *     super._approve(owner, spender, value, true);\n     * }\n     * ```\n     *\n     * Requirements are the same as {_approve}.\n     */\n    function _approve(address owner, address spender, uint256 value, bool emitEvent) internal virtual {\n        if (owner == address(0)) {\n            revert ERC20InvalidApprover(address(0));\n        }\n        if (spender == address(0)) {\n            revert ERC20InvalidSpender(address(0));\n        }\n        _allowances[owner][spender] = value;\n        if (emitEvent) {\n            emit Approval(owner, spender, value);\n        }\n    }\n\n    /**\n     * @dev Updates `owner` s allowance for `spender` based on spent `value`.\n     *\n     * Does not update the allowance value in case of infinite allowance.\n     * Revert if not enough allowance is available.\n     *\n     * Does not emit an {Approval} event.\n     */\n    function _spendAllowance(address owner, address spender, uint256 value) internal virtual {\n        uint256 currentAllowance = allowance(owner, spender);\n        if (currentAllowance != type(uint256).max) {\n            if (currentAllowance < value) {\n                revert ERC20InsufficientAllowance(spender, currentAllowance, value);\n            }\n            unchecked {\n                _approve(owner, spender, currentAllowance - value, false);\n            }\n        }\n    }\n}\n"},"@openzeppelin/contracts/token/ERC20/IERC20.sol":{"content":"// SPDX-License-Identifier: MIT\n// OpenZeppelin Contracts (last updated v5.0.0) (token/ERC20/IERC20.sol)\n\npragma solidity ^0.8.20;\n\n/**\n * @dev Interface of the ERC20 standard as defined in the EIP.\n */\ninterface IERC20 {\n    /**\n     * @dev Emitted when `value` tokens are moved from one account (`from`) to\n     * another (`to`).\n     *\n     * Note that `value` may be zero.\n     */\n    event Transfer(address indexed from, address indexed to, uint256 value);\n\n    /**\n     * @dev Emitted when the allowance of a `spender` for an `owner` is set by\n     * a call to {approve}. `value` is the new allowance.\n     */\n    event Approval(address indexed owner, address indexed spender, uint256 value);\n\n    /**\n     * @dev Returns the value of tokens in existence.\n     */\n    function totalSupply() external view returns (uint256);\n\n    /**\n     * @dev Returns the value of tokens owned by `account`.\n     */\n    function balanceOf(address account) external view returns (uint256);\n\n    /**\n     * @dev Moves a `value` amount of tokens from the caller's account to `to`.\n     *\n     * Returns a boolean value indicating whether the operation succeeded.\n     *\n     * Emits a {Transfer} event.\n     */\n    function transfer(address to, uint256 value) external returns (bool);\n\n    /**\n     * @dev Returns the remaining number of tokens that `spender` will be\n     * allowed to spend on behalf of `owner` through {transferFrom}. This is\n     * zero by default.\n     *\n     * This value changes when {approve} or {transferFrom} are called.\n     */\n    function allowance(address owner, address spender) external view returns (uint256);\n\n    /**\n     * @dev Sets a `value` amount of tokens as the allowance of `spender` over the\n     * caller's tokens.\n     *\n     * Returns a boolean value indicating whether the operation succeeded.\n     *\n     * IMPORTANT: Beware that changing an allowance with this method brings the risk\n     * that someone may use both the old and the new allowance by unfortunate\n     * transaction ordering. One possible solution to mitigate this race\n     * condition is to first reduce the spender's allowance to 0 and set the\n     * desired value afterwards:\n     * https://github.com/ethereum/EIPs/issues/20#issuecomment-263524729\n     *\n     * Emits an {Approval} event.\n     */\n    function approve(address spender, uint256 value) external returns (bool);\n\n    /**\n     * @dev Moves a `value` amount of tokens from `from` to `to` using the\n     * allowance mechanism. `value` is then deducted from the caller's\n     * allowance.\n     *\n     * Returns a boolean value indicating whether the operation succeeded.\n     *\n     * Emits a {Transfer} event.\n     */\n    function transferFrom(address from, address to, uint256 value) external returns (bool);\n}\n"},"@openzeppelin/contracts/token/ERC20/extensions/IERC20Metadata.sol":{"content":"// SPDX-License-Identifier: MIT\n// OpenZeppelin Contracts (last updated v5.0.0) (token/ERC20/extensions/IERC20Metadata.sol)\n\npragma solidity ^0.8.20;\n\nimport {IERC20} from \"../IERC20.sol\";\n\n/**\n * @dev Interface for the optional metadata functions from the ERC20 standard.\n */\ninterface IERC20Metadata is IERC20 {\n    /**\n     * @dev Returns the name of the token.\n     */\n    function name() external view returns (string memory);\n\n    /**\n     * @dev Returns the symbol of the token.\n     */\n    function symbol() external view returns (string memory);\n\n    /**\n     * @dev Returns the decimals places of the token.\n     */\n    function decimals() external view returns (uint8);\n}\n"},"@openzeppelin/contracts/utils/Context.sol":{"content":"// SPDX-License-Identifier: MIT\n// OpenZeppelin Contracts (last updated v5.0.1) (utils/Context.sol)\n\npragma solidity ^0.8.20;\n\n/**\n * @dev Provides information about the current execution context, including the\n * sender of the transaction and its data. While these are generally available\n * via msg.sender and msg.data, they should not be accessed in such a direct\n * manner, since when dealing with meta-transactions the account sending and\n * paying for execution may not be the actual sender (as far as an application\n * is concerned).\n *\n * This contract is only required for intermediate, library-like contracts.\n */\nabstract contract Context {\n    function _msgSender() internal view virtual returns (address) {\n        return msg.sender;\n    }\n\n    function _msgData() internal view virtual returns (bytes calldata) {\n        return msg.data;\n    }\n\n    function _contextSuffixLength() internal view virtual returns (uint256) {\n        return 0;\n    }\n}\n"},"@openzeppelin/contracts/interfaces/draft-IERC6093.sol":{"content":"// SPDX-License-Identifier: MIT\n// OpenZeppelin Contracts (last updated v5.0.0) (interfaces/draft-IERC6093.sol)\npragma solidity ^0.8.20;\n\n/**\n * @dev Standard ERC20 Errors\n * Interface of the https://eips.ethereum.org/EIPS/eip-6093[ERC-6093] custom errors for ERC20 tokens.\n */\ninterface IERC20Errors {\n    /**\n     * @dev Indicates an error related to the current `balance` of a `sender`. Used in transfers.\n     * @param sender Address whose tokens are being transferred.\n     * @param balance Current balance for the interacting account.\n     * @param needed Minimum amount required to perform a transfer.\n     */\n    error ERC20InsufficientBalance(address sender, uint256 balance, uint256 needed);\n\n    /**\n     * @dev Indicates a failure with the token `sender`. Used in transfers.\n     * @param sender Address whose tokens are being transferred.\n     */\n    error ERC20InvalidSender(address sender);\n\n    /**\n     * @dev Indicates a failure with the token `receiver`. Used in transfers.\n     * @param receiver Address to which tokens are being transferred.\n     */\n    error ERC20InvalidReceiver(address receiver);\n\n    /**\n     * @dev Indicates a failure with the `spender`’s `allowance`. Used in transfers.\n     * @param spender Address that may be allowed to operate on tokens without being their owner.\n     * @param allowance Amount of tokens a `spender` is allowed to operate with.\n     * @param needed Minimum amount required to perform a transfer.\n     */\n    error ERC20InsufficientAllowance(address spender, uint256 allowance, uint256 needed);\n\n    /**\n     * @dev Indicates a failure with the `approver` of a token to be approved. Used in approvals.\n     * @param approver Address initiating an approval operation.\n     */\n    error ERC20InvalidApprover(address approver);\n\n    /**\n     * @dev Indicates a failure with the `spender` to be approved. Used in approvals.\n     * @param spender Address that may be allowed to operate on tokens without being their owner.\n     */\n    error ERC20InvalidSpender(address spender);\n}\n\n/**\n * @dev Standard ERC721 Errors\n * Interface of the https://eips.ethereum.org/EIPS/eip-6093[ERC-6093] custom errors for ERC721 tokens.\n */\ninterface IERC721Errors {\n    /**\n     * @dev Indicates that an address can't be an owner. For example, `address(0)` is a forbidden owner in EIP-20.\n     * Used in balance queries.\n     * @param owner Address of the current owner of a token.\n     */\n    error ERC721InvalidOwner(address owner);\n\n    /**\n     * @dev Indicates a `tokenId` whose `owner` is the zero address.\n     * @param tokenId Identifier number of a token.\n     */\n    error ERC721NonexistentToken(uint256 tokenId);\n\n    /**\n     * @dev Indicates an error related to the ownership over a particular token. Used in transfers.\n     * @param sender Address whose tokens are being transferred.\n     * @param tokenId Identifier number of a token.\n     * @param owner Address of the current owner of a token.\n     */\n    error ERC721IncorrectOwner(address sender, uint256 tokenId, address owner);\n\n    /**\n     * @dev Indicates a failure with the token `sender`. Used in transfers.\n     * @param sender Address whose tokens are being transferred.\n     */\n    error ERC721InvalidSender(address sender);\n\n    /**\n     * @dev Indicates a failure with the token `receiver`. Used in transfers.\n     * @param receiver Address to which tokens are being transferred.\n     */\n    error ERC721InvalidReceiver(address receiver);\n\n    /**\n     * @dev Indicates a failure with the `operator`’s approval. Used in transfers.\n     * @param operator Address that may be allowed to operate on tokens without being their owner.\n     * @param tokenId Identifier number of a token.\n     */\n    error ERC721InsufficientApproval(address operator, uint256 tokenId);\n\n    /**\n     * @dev Indicates a failure with the `approver` of a token to be approved. Used in approvals.\n     * @param approver Address initiating an approval operation.\n     */\n    error ERC721InvalidApprover(address approver);\n\n    /**\n     * @dev Indicates a failure with the `operator` to be approved. Used in approvals.\n     * @param operator Address that may be allowed to operate on tokens without being their owner.\n     */\n    error ERC721InvalidOperator(address operator);\n}\n\n/**\n * @dev Standard ERC1155 Errors\n * Interface of the https://eips.ethereum.org/EIPS/eip-6093[ERC-6093] custom errors for ERC1155 tokens.\n */\ninterface IERC1155Errors {\n    /**\n     * @dev Indicates an error related to the current `balance` of a `sender`. Used in transfers.\n     * @param sender Address whose tokens are being transferred.\n     * @param balance Current balance for the interacting account.\n     * @param needed Minimum amount required to perform a transfer.\n     * @param tokenId Identifier number of a token.\n     */\n    error ERC1155InsufficientBalance(address sender, uint256 balance, uint256 needed, uint256 tokenId);\n\n    /**\n     * @dev Indicates a failure with the token `sender`. Used in transfers.\n     * @param sender Address whose tokens are being transferred.\n     */\n    error ERC1155InvalidSender(address sender);\n\n    /**\n     * @dev Indicates a failure with the token `receiver`. Used in transfers.\n     * @param receiver Address to which tokens are being transferred.\n     */\n    error ERC1155InvalidReceiver(address receiver);\n\n    /**\n     * @dev Indicates a failure with the `operator`’s approval. Used in transfers.\n     * @param operator Address that may be allowed to operate on tokens without being their owner.\n     * @param owner Address of the current owner of a token.\n     */\n    error ERC1155MissingApprovalForAll(address operator, address owner);\n\n    /**\n     * @dev Indicates a failure with the `approver` of a token to be approved. Used in approvals.\n     * @param approver Address initiating an approval operation.\n     */\n    error ERC1155InvalidApprover(address approver);\n\n    /**\n     * @dev Indicates a failure with the `operator` to be approved. Used in approvals.\n     * @param operator Address that may be allowed to operate on tokens without being their owner.\n     */\n    error ERC1155InvalidOperator(address operator);\n\n    /**\n     * @dev Indicates an array length mismatch between ids and values in a safeBatchTransferFrom operation.\n     * Used in batch transfers.\n     * @param idsLength Length of the array of token identifiers\n     * @param valuesLength Length of the array of token amounts\n     */\n    error ERC1155InvalidArrayLength(uint256 idsLength, uint256 valuesLength);\n}\n"}},"settings":{"optimizer":{"enabled":true,"runs":200},"evmVersion":"paris","outputSelection":{"*":{"*":["abi","evm.bytecode","evm.deployedBytecode","metadata"]}}}};
const BYTECODE = "0x60806040523480156200001157600080fd5b50604051620010d4380380620010d4833981016040819052620000349162000373565b86866003620000448382620004d7565b506004620000538282620004d7565b5050506001600160a01b0383166200007e5760405163d92e233d60e01b815260040160405180910390fd5b60058054821515620100000262ff000019851580156101000261ffff1990941660ff8b16179390931716179091556200010757600580546301000000600160b81b03191663010000006001600160a01b038616908102919091179091556040516000907f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0908290a35b62000113838562000120565b50505050505050620005cb565b6001600160a01b038216620001505760405163ec442f0560e01b8152600060048201526024015b60405180910390fd5b6200015e6000838362000162565b5050565b6001600160a01b03831662000191578060026000828254620001859190620005a3565b90915550620002059050565b6001600160a01b03831660009081526020819052604090205481811015620001e65760405163391434e360e21b81526001600160a01b0385166004820152602481018290526044810183905260640162000147565b6001600160a01b03841660009081526020819052604090209082900390555b6001600160a01b038216620002235760028054829003905562000242565b6001600160a01b03821660009081526020819052604090208054820190555b816001600160a01b0316836001600160a01b03167fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef836040516200028891815260200190565b60405180910390a3505050565b634e487b7160e01b600052604160045260246000fd5b600082601f830112620002bd57600080fd5b81516001600160401b0380821115620002da57620002da62000295565b604051601f8301601f19908116603f0116810190828211818310171562000305576200030562000295565b81604052838152602092508660208588010111156200032357600080fd5b600091505b8382101562000347578582018301518183018401529082019062000328565b6000602085830101528094505050505092915050565b805180151581146200036e57600080fd5b919050565b600080600080600080600060e0888a0312156200038f57600080fd5b87516001600160401b0380821115620003a757600080fd5b620003b58b838c01620002ab565b985060208a0151915080821115620003cc57600080fd5b50620003db8a828b01620002ab565b965050604088015160ff81168114620003f357600080fd5b606089015160808a015191965094506001600160a01b03811681146200041857600080fd5b92506200042860a089016200035d565b91506200043860c089016200035d565b905092959891949750929550565b600181811c908216806200045b57607f821691505b6020821081036200047c57634e487b7160e01b600052602260045260246000fd5b50919050565b601f821115620004d2576000816000526020600020601f850160051c81016020861015620004ad5750805b601f850160051c820191505b81811015620004ce57828155600101620004b9565b5050505b505050565b81516001600160401b03811115620004f357620004f362000295565b6200050b8162000504845462000446565b8462000482565b602080601f8311600181146200054357600084156200052a5750858301515b600019600386901b1c1916600185901b178555620004ce565b600085815260208120601f198616915b82811015620005745788860151825594840194600190910190840162000553565b5085821015620005935787850151600019600388901b60f8161c191681555b5050505050600190811b01905550565b80820180821115620005c557634e487b7160e01b600052601160045260246000fd5b92915050565b610af980620005db6000396000f3fe608060405234801561001057600080fd5b506004361061010b5760003560e01c806370a08231116100a257806395d89b411161007157806395d89b411461023b578063a07c7ce414610243578063a9059cbb14610256578063dd62ed3e14610269578063f2fde38b146102a257600080fd5b806370a08231146101c5578063715018a6146101ee57806379cc6790146101f65780638da5cb5b1461020957600080fd5b8063313ce567116100de578063313ce5671461017657806340c10f191461018b57806342966c68146101a05780634bf365df146101b357600080fd5b806306fdde0314610110578063095ea7b31461012e57806318160ddd1461015157806323b872dd14610163575b600080fd5b6101186102b5565b6040516101259190610929565b60405180910390f35b61014161013c366004610994565b610347565b6040519015158152602001610125565b6002545b604051908152602001610125565b6101416101713660046109be565b610361565b60055460405160ff9091168152602001610125565b61019e610199366004610994565b610385565b005b61019e6101ae3660046109fa565b6103ed565b60055461014190610100900460ff1681565b6101556101d3366004610a13565b6001600160a01b031660009081526020819052604090205490565b61019e610423565b61019e610204366004610994565b6104a9565b60055461022390630100000090046001600160a01b031681565b6040516001600160a01b039091168152602001610125565b6101186104e7565b6005546101419062010000900460ff1681565b610141610264366004610994565b6104f6565b610155610277366004610a35565b6001600160a01b03918216600090815260016020908152604080832093909416825291909152205490565b61019e6102b0366004610a13565b610504565b6060600380546102c490610a68565b80601f01602080910402602001604051908101604052809291908181526020018280546102f090610a68565b801561033d5780601f106103125761010080835404028352916020019161033d565b820191906000526020600020905b81548152906001019060200180831161032057829003601f168201915b5050505050905090565b6000336103558185856105ca565b60019150505b92915050565b60003361036f8582856105dc565b61037a85858561065f565b506001949350505050565b600554630100000090046001600160a01b031633146103b7576040516330cd747160e01b815260040160405180910390fd5b600554610100900460ff166103df5760405163af79b43760e01b815260040160405180910390fd5b6103e982826106be565b5050565b60055462010000900460ff1661041657604051634dee6bd960e11b815260040160405180910390fd5b61042033826106f4565b50565b600554630100000090046001600160a01b03163314610455576040516330cd747160e01b815260040160405180910390fd5b600554604051600091630100000090046001600160a01b0316907f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0908390a3600580546301000000600160b81b0319169055565b60055462010000900460ff166104d257604051634dee6bd960e11b815260040160405180910390fd5b6104dd8233836105dc565b6103e982826106f4565b6060600480546102c490610a68565b60003361035581858561065f565b600554630100000090046001600160a01b03163314610536576040516330cd747160e01b815260040160405180910390fd5b6001600160a01b03811661055d5760405163d92e233d60e01b815260040160405180910390fd5b6005546040516001600160a01b03808416926301000000900416907f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e090600090a3600580546001600160a01b039092166301000000026301000000600160b81b0319909216919091179055565b6105d7838383600161072a565b505050565b6001600160a01b038381166000908152600160209081526040808320938616835292905220546000198114610659578181101561064a57604051637dc7a0d960e11b81526001600160a01b038416600482015260248101829052604481018390526064015b60405180910390fd5b6106598484848403600061072a565b50505050565b6001600160a01b03831661068957604051634b637e8f60e11b815260006004820152602401610641565b6001600160a01b0382166106b35760405163ec442f0560e01b815260006004820152602401610641565b6105d78383836107ff565b6001600160a01b0382166106e85760405163ec442f0560e01b815260006004820152602401610641565b6103e9600083836107ff565b6001600160a01b03821661071e57604051634b637e8f60e11b815260006004820152602401610641565b6103e9826000836107ff565b6001600160a01b0384166107545760405163e602df0560e01b815260006004820152602401610641565b6001600160a01b03831661077e57604051634a1406b160e11b815260006004820152602401610641565b6001600160a01b038085166000908152600160209081526040808320938716835292905220829055801561065957826001600160a01b0316846001600160a01b03167f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b925846040516107f191815260200190565b60405180910390a350505050565b6001600160a01b03831661082a57806002600082825461081f9190610aa2565b9091555061089c9050565b6001600160a01b0383166000908152602081905260409020548181101561087d5760405163391434e360e21b81526001600160a01b03851660048201526024810182905260448101839052606401610641565b6001600160a01b03841660009081526020819052604090209082900390555b6001600160a01b0382166108b8576002805482900390556108d7565b6001600160a01b03821660009081526020819052604090208054820190555b816001600160a01b0316836001600160a01b03167fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef8360405161091c91815260200190565b60405180910390a3505050565b60006020808352835180602085015260005b818110156109575785810183015185820160400152820161093b565b506000604082860101526040601f19601f8301168501019250505092915050565b80356001600160a01b038116811461098f57600080fd5b919050565b600080604083850312156109a757600080fd5b6109b083610978565b946020939093013593505050565b6000806000606084860312156109d357600080fd5b6109dc84610978565b92506109ea60208501610978565b9150604084013590509250925092565b600060208284031215610a0c57600080fd5b5035919050565b600060208284031215610a2557600080fd5b610a2e82610978565b9392505050565b60008060408385031215610a4857600080fd5b610a5183610978565b9150610a5f60208401610978565b90509250929050565b600181811c90821680610a7c57607f821691505b602082108103610a9c57634e487b7160e01b600052602260045260246000fd5b50919050565b8082018082111561035b57634e487b7160e01b600052601160045260246000fdfea264697066735822122056cd758cf3978a218694e9b3a07b8e2ab04ff4552575ecdbf6fa185a26c67a7764736f6c63430008180033";
const COMPILER = "v0.8.24+commit.e11b9ed9";
const CONTRACT = "OpenHelixToken.sol:OpenHelixToken";

const CHAINS = {
  56:       { name: "BNB Chain",    rpc: "https://bsc-dataseed.bnbchain.org" },
  97:       { name: "BNB Testnet",  rpc: "https://bsc-testnet-dataseed.bnbchain.org" },
  1:        { name: "Ethereum",     rpc: "https://ethereum-rpc.publicnode.com" },
  11155111: { name: "Sepolia",      rpc: "https://ethereum-sepolia-rpc.publicnode.com" },
  8453:     { name: "Base",         rpc: "https://mainnet.base.org" },
  84532:    { name: "Base Sepolia", rpc: "https://sepolia.base.org" },
  42161:    { name: "Arbitrum",     rpc: "https://arb1.arbitrum.io/rpc" },
  10:       { name: "Optimism",     rpc: "https://mainnet.optimism.io" },
  137:      { name: "Polygon",      rpc: "https://polygon-rpc.com" },
  43114:    { name: "Avalanche",    rpc: "https://api.avax.network/ext/bc/C/rpc" },
};

// SHA-256 of the code that every OpenHelix token leaves on the blockchain (the compiled "deployedBytecode").
const RUNTIME_SHA256 = "9658b764b1477772fc4958d0156f2f8018450b6e1d695a8a37b35da800dfacaa";

const ETHERSCAN = "https://api.etherscan.io/v2/api";
const SOURCIFY = "https://sourcify.dev/server";
const RE_ADDR = /^0x[0-9a-fA-F]{40}$/;
const RE_TX = /^0x[0-9a-fA-F]{64}$/;
const RE_GUID = /^[A-Za-z0-9]{10,80}$/;
const RE_UUID = /^[0-9a-fA-F-]{36}$/;

async function fetchJson(url, opts = {}, ms = 8000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    const r = await fetch(url, { ...opts, signal: ctrl.signal });
    const text = await r.text();
    let json = null;
    try { json = JSON.parse(text); } catch { json = { raw: text }; }
    return { httpStatus: r.status, json };
  } finally {
    clearTimeout(t);
  }
}

// Requests per visitor in ten minutes. Uses the project's Redis when it is connected. Otherwise it
// counts in memory, which only covers one running copy of this function.
const LIMITS = { submit: 24, status: 240 };
const KV = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const local = new Map();
async function overLimit(req, mode) {
  const who = String((req.headers || {})["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  const slot = `verify:${mode}:${Math.floor(Date.now() / 600000)}:${who}`;
  if (local.size > 5000) local.clear();
  let n = (local.get(slot) || 0) + 1;
  local.set(slot, n);
  if (KV && KV_TOKEN) {
    try {
      const { json } = await fetchJson(KV.replace(/\/$/, "") + "/pipeline", {
        method: "POST", headers: { Authorization: "Bearer " + KV_TOKEN, "Content-Type": "application/json" },
        body: JSON.stringify([["INCR", slot], ["EXPIRE", slot, 900]]),
      }, 2000);
      n = Math.max(n, Number(json && json[0] && json[0].result) || 0);
    } catch { /* keep the local count */ }
  }
  return n > LIMITS[mode];
}

async function rpc(chain, method, params) {
  const { json } = await fetchJson(chain.rpc, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  if (json && json.error) throw new Error(json.error.message || "RPC error");
  return json ? json.result : null;
}

// Find the creation tx (Etherscan helper, if a key is set) — only needed when the client didn't send it.
async function findCreationTx(chainid, address, key) {
  if (!key) return null;
  const qs = new URLSearchParams({ chainid: String(chainid), module: "contract", action: "getcontractcreation", contractaddresses: address, apikey: key });
  const { json } = await fetchJson(`${ETHERSCAN}?${qs}`);
  if (json && json.status === "1" && Array.isArray(json.result) && json.result[0]) return json.result[0].txHash;
  return null;
}

// Confirms the tx deployed THIS address with OpenHelix bytecode; returns ABI-encoded constructor args (no 0x).
async function inspectDeployment(chain, address, txHash) {
  const [tx, receipt] = await Promise.all([
    rpc(chain, "eth_getTransactionByHash", [txHash]),
    rpc(chain, "eth_getTransactionReceipt", [txHash]),
  ]);
  if (!tx || !receipt) throw new Error("Deployment transaction not found yet. Try again in a minute.");
  if (!receipt.contractAddress || receipt.contractAddress.toLowerCase() !== address.toLowerCase())
    throw new Error("That transaction did not deploy this contract.");
  if (receipt.status !== "0x1") throw new Error("The deployment transaction failed.");
  const input = String(tx.input || tx.data || "").toLowerCase();
  const code = BYTECODE.toLowerCase();
  if (!input.startsWith(code)) throw new Error("This contract is not an OpenHelix token, so it can't be verified automatically.");
  return input.slice(code.length);
}

async function etherscanSubmit(chainid, address, args, key) {
  const qs = new URLSearchParams({ chainid: String(chainid) });
  const form = new URLSearchParams({
    apikey: key, module: "contract", action: "verifysourcecode",
    contractaddress: address,
    sourceCode: JSON.stringify(STD_INPUT),
    codeformat: "solidity-standard-json-input",
    contractname: CONTRACT,
    compilerversion: COMPILER,
    constructorArguements: args, // (sic) Etherscan's spelling
  });
  const { json } = await fetchJson(`${ETHERSCAN}?${qs}`, { method: "POST", body: form }, 9000);
  const result = String((json && json.result) || (json && json.message) || "");
  if (json && json.status === "1") return { ok: true, provider: "etherscan", id: result };
  if (/already verified/i.test(result)) return { ok: true, provider: "etherscan", already: true };
  return { ok: false, error: result || "Etherscan rejected the request" };
}

async function etherscanStatus(chainid, guid, key) {
  const qs = new URLSearchParams({ chainid: String(chainid), module: "contract", action: "checkverifystatus", guid, apikey: key });
  const { json } = await fetchJson(`${ETHERSCAN}?${qs}`);
  const result = String((json && json.result) || "");
  if (/pending|queue/i.test(result)) return { status: "pending" };
  if ((json && json.status === "1") || /already verified/i.test(result)) return { ok: true, provider: "etherscan", match: "verified" };
  return { ok: false, provider: "etherscan", error: result || "Verification failed" };
}

async function sourcifySubmit(chainid, address, txHash) {
  const body = { stdJsonInput: STD_INPUT, compilerVersion: COMPILER.replace(/^v/, ""), contractIdentifier: CONTRACT };
  if (txHash) body.creationTransactionHash = txHash;
  const { httpStatus, json } = await fetchJson(`${SOURCIFY}/v2/verify/${chainid}/${address}`, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
  }, 9000);
  if (json && json.verificationId) return { ok: true, provider: "sourcify", id: json.verificationId };
  if (httpStatus === 409 || /already/i.test(String(json && (json.customCode || json.message)))) return { ok: true, provider: "sourcify", already: true };
  return { ok: false, error: (json && (json.message || json.customCode)) || `Sourcify error (${httpStatus})` };
}

async function sourcifyStatus(id) {
  const { json } = await fetchJson(`${SOURCIFY}/v2/verify/${id}`);
  if (!json || !json.isJobCompleted) return { status: "pending" };
  const match = json.contract && (json.contract.match || json.contract.runtimeMatch || json.contract.creationMatch);
  if (match) return { ok: true, provider: "sourcify", match };
  const err = json.error && (json.error.message || json.error.customCode);
  if (/already/i.test(String(err))) return { ok: true, provider: "sourcify", match: "verified" };
  return { ok: false, provider: "sourcify", error: err || "Verification failed" };
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const key = process.env.ETHERSCAN_API_KEY || "";

  if (req.method === "GET") {
    return res.status(200).json({ ok: true, service: "OpenHelix verify", etherscan: !!key, sourcify: true, compiler: COMPILER, chains: Object.keys(CHAINS).map(Number) });
  }
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "POST only" });

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
  const { mode } = body || {};
  const chainid = Number(body && body.chainid);
  const chain = CHAINS[chainid];

  if ((mode === "submit" || mode === "status") && await overLimit(req, mode)) {
    return res.status(429).json({ ok: false, error: "Too many requests. Please wait ten minutes." });
  }

  try {
    if (mode === "submit") {
      const address = String((body && body.address) || "");
      let txHash = body && body.txHash ? String(body.txHash) : "";
      if (!chain) return res.status(400).json({ ok: false, error: "Unsupported network" });
      if (!RE_ADDR.test(address)) return res.status(400).json({ ok: false, error: "Invalid contract address" });
      if (txHash && !RE_TX.test(txHash)) return res.status(400).json({ ok: false, error: "Invalid transaction hash" });

      if (!txHash) {
        const code = String((await rpc(chain, "eth_getCode", [address, "latest"])) || "").toLowerCase();
        if (createHash("sha256").update(code).digest("hex") !== RUNTIME_SHA256) throw new Error("This contract is not an OpenHelix token, so it can't be verified automatically.");
      }
      if (!txHash) txHash = (await findCreationTx(chainid, address, key)) || "";
      let args = null;
      if (txHash) args = await inspectDeployment(chain, address, txHash); // throws if not an OpenHelix token

      const errors = [];
      if (key && args !== null) {
        const r = await etherscanSubmit(chainid, address, args, key);
        if (r.ok) return res.status(200).json(r);
        errors.push("Etherscan: " + r.error);
      } else if (!key) {
        errors.push("Etherscan: no API key configured");
      } else {
        errors.push("Etherscan: deployment transaction unknown");
      }
      const s = await sourcifySubmit(chainid, address, txHash);
      if (s.ok) return res.status(200).json({ ...s, notes: errors });
      errors.push("Sourcify: " + s.error);
      return res.status(200).json({ ok: false, error: errors.join(" | ") });
    }

    if (mode === "status") {
      const provider = body && body.provider;
      const id = String((body && body.id) || "");
      if (provider === "etherscan") {
        if (!chain) return res.status(400).json({ ok: false, error: "Unsupported network" });
        if (!key) return res.status(400).json({ ok: false, error: "Server missing ETHERSCAN_API_KEY" });
        if (!RE_GUID.test(id)) return res.status(400).json({ ok: false, error: "Invalid id" });
        return res.status(200).json(await etherscanStatus(chainid, id, key));
      }
      if (provider === "sourcify") {
        if (!RE_UUID.test(id)) return res.status(400).json({ ok: false, error: "Invalid id" });
        return res.status(200).json(await sourcifyStatus(id));
      }
      return res.status(400).json({ ok: false, error: "Unknown provider" });
    }

    return res.status(400).json({ ok: false, error: "Unknown mode" });
  } catch (e) {
    const msg = e && e.name === "AbortError" ? "The explorer took too long to respond. Try again." : (e && e.message) || "Request failed";
    return res.status(200).json({ ok: false, error: msg });
  }
}
